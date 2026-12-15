"""Private storage helpers for the Genie editor; no public path is registered."""
from __future__ import annotations

import base64
from contextlib import contextmanager
import hashlib
from io import BytesIO
import json
import math
import os
import re
import stat
import uuid

from PIL import Image, UnidentifiedImageError

MAX_BYTES = 12 * 1024 * 1024
MAX_EDIT_BYTES = 3_600_000
DOMAIN = 'genie_floorplan'
KEY = re.compile(r'[a-z][a-z0-9_-]{0,63}')
ENTITY = re.compile(r'([a-z_]+)\.[a-z0-9_]+')
TYPES = {'png': 'PNG', 'jpeg': 'JPEG', 'webp': 'WEBP'}
DOMAINS = {'cover', 'climate', 'media_player', 'vacuum', 'lock', 'camera', 'sensor', 'binary_sensor'}


class Conflict(ValueError):
    """Another editor saved a newer revision."""


def _key(value):
    return isinstance(value, str) and bool(KEY.fullmatch(value)) and value not in {'constructor', 'prototype'}


@contextmanager
def _directory(config_dir, create=False):
    dirs = [os.open(config_dir, os.O_RDONLY | os.O_DIRECTORY)]
    try:
        for name in (DOMAIN, 'homes'):
            if create:
                try:
                    os.mkdir(name, mode=0o700, dir_fd=dirs[-1])
                except FileExistsError:
                    pass
            dirs.append(os.open(name, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=dirs[-1]))
        yield dirs[-1]
    finally:
        for fd in reversed(dirs):
            os.close(fd)


def _read_at(folder, filename):
    fd = os.open(filename, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=folder)
    with os.fdopen(fd, 'rb') as stream:
        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):
            raise ValueError('Invalid home file')
        raw = stream.read(MAX_BYTES + 1)
    if not raw or len(raw) > MAX_BYTES:
        raise ValueError('Invalid home size')
    return raw


def _revision(raw):
    return hashlib.sha256(raw).hexdigest()


def read_home(config_dir, home_id, allow_new=False):
    if not _key(home_id):
        raise ValueError('Invalid home identifier')
    try:
        with _directory(config_dir) as folder:
            raw = _read_at(folder, f'{home_id}.json')
    except FileNotFoundError:
        if allow_new:
            return None, None
        raise
    payload = json.loads(raw)
    if not isinstance(payload, dict) or set(payload) != {'scene', 'assets', 'bindings'} or not all(isinstance(v, dict) for v in payload.values()):
        raise ValueError('Invalid home package')
    return payload, _revision(raw)


def _pct(value):
    return type(value) in (int, float) and 0 <= value <= 100 and math.isfinite(value)


def _polygon(value):
    return (isinstance(value, list) and 3 <= len(value) <= 100
            and all(isinstance(p, list) and len(p)==2 and all(_pct(c) for c in p) for p in value)
            and abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(value,value[1:]+value[:1],strict=True))) > .5)


def _text(value):
    return isinstance(value, str) and 0 < len(value.strip()) <= 150


def _entity(value, domains):
    return isinstance(value, str) and (match := ENTITY.fullmatch(value)) and match[1] in domains


def _raster(value):
    if not isinstance(value, str) or len(value)>8_500_000 or not value.startswith('data:image/'):
        raise ValueError('Invalid raster')
    fmt, delimiter, encoded = value[11:].partition(';base64,')
    if not delimiter or fmt not in TYPES:
        raise ValueError('Invalid raster')
    try:
        image_bytes = base64.b64decode(encoded, validate=True)
        with Image.open(BytesIO(image_bytes), formats=[TYPES[fmt]]) as img:
            if max(img.size)>4096 or img.width*img.height>12_000_000 or getattr(img,'n_frames',1)!=1:
                raise ValueError('Image dimensions not supported')
            img.verify()
    except (OSError, UnidentifiedImageError, Image.DecompressionBombError) as error:
        raise ValueError('Invalid raster') from error


def validate_home(home):
    """Validate saved package independently of the browser."""
    if not isinstance(home, dict) or set(home)!={'scene','assets','bindings'} or not all(isinstance(v,dict) for v in home.values()):
        raise ValueError('Invalid home package')
    scene,assets,bindings = (home[key] for key in ('scene','assets','bindings'))
    floors=scene.get('floors')
    if scene.get('version')!=1 or not isinstance(floors,list) or not floors or set(scene)-{'version','floors','coverFloor'}:
        raise ValueError('Invalid scene')
    expected=set(); floor_ids=set(); room_ids=set()
    for floor in floors:
        if (not isinstance(floor,dict) or set(floor)-{'id','label','short','labelEn','image','rooms'}
            or not _key(floor.get('id')) or floor['id'] in floor_ids or not _key(floor.get('image'))
            or not all(_text(floor.get(key)) for key in ('label','short')) or 'labelEn' in floor and not _text(floor['labelEn'])
            or not isinstance(floor.get('rooms'),list) or not floor['rooms']):
            raise ValueError('Invalid floor')
        floor_ids.add(floor['id']);expected.add(floor['image'])
        for room in floor['rooms']:
            geometry={'fx','fy','fx2','fy2','rx','ry','rx2','ry2','feather'}
            if (not isinstance(room,dict) or set(room)-({'id','name','nameEn','x','y','maskAsset','polygon','lightPolygon','led','demoOn'}|geometry)
                or not _key(room.get('id')) or room['id'] in room_ids or not _key(room.get('maskAsset'))
                or not _text(room.get('name')) or 'nameEn' in room and not _text(room['nameEn'])
                or not all(_pct(room.get(k)) for k in ('x','y')) or any(not _pct(room[k]) for k in (set(room)&geometry))
                or any(k in room and not _polygon(room[k]) for k in ('polygon','lightPolygon'))
                or 'demoOn' in room and not isinstance(room['demoOn'],bool)
                or 'led' in room and (not isinstance(room['led'],str) or len(room['led'])>400 or not re.fullmatch(r'M [\d.,]+(?: L [\d.,]+)+',room['led']))):
                raise ValueError('Invalid room')
            room_ids.add(room['id']);expected.add(room['maskAsset'])
    if (scene.get('coverFloor') is not None and scene['coverFloor'] not in floor_ids) or set(assets)!=expected:
        raise ValueError('Invalid assets')
    for asset in assets.values():
        _raster(asset)
    if set(bindings)-{'cover','covers','lights','devices','scenes'} or 'cover' in bindings and not _entity(bindings['cover'],{'cover'}):
        raise ValueError('Invalid bindings')
    for name,allowed,ids,limit in [('lights',{'light','switch'},room_ids,0),('covers',{'cover'},floor_ids,0),('devices',DOMAINS,room_ids,12),('scenes',{'scene'},floor_ids,8)]:
        items=bindings.get(name,{})
        if not isinstance(items,dict) or set(items)-ids:
            raise ValueError('Invalid binding location')
        for value in items.values():
            if limit:
                if not isinstance(value,list) or len(value)>limit or not all(_entity(e,allowed) for e in value) or len(set(value))!=len(value):
                    raise ValueError('Invalid entity bindings')
            elif not _entity(value,allowed):
                raise ValueError('Invalid entity binding')


def save_home(config_dir, home_id, home, expected):
    if not _key(home_id):
        raise ValueError('Invalid home identifier')
    raw=json.dumps(home,ensure_ascii=False,allow_nan=False,separators=(',',':')).encode()
    if len(raw)>MAX_EDIT_BYTES:
        raise ValueError('Home package too large')
    validate_home(home)
    filename=f'{home_id}.json'
    with _directory(config_dir,create=True) as folder:
        try:
            current=_revision(_read_at(folder,filename))
        except FileNotFoundError:
            current=None
        if current!=expected:
            raise Conflict
        temporary=f'.genie-write-{uuid.uuid4().hex}'
        try:
            fd=os.open(temporary,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600,dir_fd=folder)
            with os.fdopen(fd,'wb') as stream:
                stream.write(raw);stream.flush();os.fsync(stream.fileno())
            os.replace(temporary,filename,src_dir_fd=folder,dst_dir_fd=folder)
            os.fsync(folder)
        finally:
            try:
                os.unlink(temporary,dir_fd=folder)
            except FileNotFoundError:
                pass
    return _revision(raw)
