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
MAX_VIEWERS = 1024
MAX_SHUTTERS_PER_FLOOR = 24
USER_ID = re.compile(r'[a-f0-9]{32}')
KEY = re.compile(r'[a-z][a-z0-9_-]{0,63}')
ENTITY = re.compile(r'([a-z_]+)\.[a-z0-9_]+')
TYPES = {'png': 'PNG', 'jpeg': 'JPEG', 'webp': 'WEBP'}
DOMAINS = {'cover', 'climate', 'media_player', 'vacuum', 'lock', 'camera', 'sensor', 'binary_sensor'}
PLACEMENT_DOMAINS = (DOMAINS - {'cover'}) | {'light', 'switch', 'fan', 'scene'}
PLACEMENT_ICONS = {'light', 'shade', 'fan', 'switch', 'climate', 'media', 'sensor', 'lock', 'camera', 'vacuum', 'scene', 'device'}
QUICK_ICONS = PLACEMENT_ICONS | {'script', 'sun', 'moon', 'shadeOpen', 'shadeClosed'}
QUICK_DOMAINS = {'scene', 'script'}
PLACEMENT_KINDS = {'auto', 'light', 'fan', 'switch', 'device'}

def _pair(value):
    return isinstance(value,list) and len(value)==2 and all(_pct(v) for v in value)

def _image_size(value):
    return (isinstance(value,list) and len(value)==2 and all(type(n) is int and 0<n<=8192 for n in value)
            and value[0]*value[1]<=32_000_000)

def _icon(value):
    return isinstance(value,str) and value in PLACEMENT_ICONS

def _kind(value):
    return isinstance(value,str) and value in PLACEMENT_KINDS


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


def checked_viewers(value):
    if (not isinstance(value, list) or len(value) > MAX_VIEWERS
        or not all(isinstance(uid, str) and USER_ID.fullmatch(uid) for uid in value)
        or len(set(value)) != len(value)):
        raise ValueError('Invalid viewers')
    return value


def _decode(raw):
    package = json.loads(raw)
    if not isinstance(package, dict):
        raise ValueError('Invalid home package')
    viewers = checked_viewers(package.pop('viewer_ids', []))
    if set(package) != {'scene', 'assets', 'bindings'} or not all(isinstance(v, dict) for v in package.values()):
        raise ValueError('Invalid home package')
    return package, viewers


def read_home(config_dir, home_id, allow_new=False):
    if not _key(home_id):
        raise ValueError('Invalid home identifier')
    try:
        with _directory(config_dir) as folder:
            raw = _read_at(folder, f'{home_id}.json')
    except FileNotFoundError:
        if allow_new:
            return None, None, []
        raise
    package, viewers = _decode(raw)
    return package, _revision(raw), viewers


def _pct(value):
    return type(value) in (int, float) and 0 <= value <= 100 and math.isfinite(value)


def _polygon(value):
    return (isinstance(value, list) and 3 <= len(value) <= 100
            and all(isinstance(p, list) and len(p)==2 and all(_pct(c) for c in p) for p in value)
            and abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(value,value[1:]+value[:1],strict=True))) > .5)


def _text(value):
    return isinstance(value, str) and 0 < len(value) <= 150 and bool(value.strip())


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
    if type(scene.get('version')) is not int or scene['version']!=1 or not isinstance(floors,list) or not floors or set(scene)-{'version','floors','coverFloor'}:
        raise ValueError('Invalid scene')
    expected=set(); floor_ids=set(); room_ids=set(); shutter_ids=set(); placement_ids=set()
    for floor in floors:
        if (not isinstance(floor,dict) or set(floor)-{'id','label','short','labelEn','image','rooms','shutters','placements','sourceSize','nowPlaying'}
            or not _key(floor.get('id')) or floor['id'] in floor_ids or not _key(floor.get('image'))
            or not all(_text(floor.get(key)) for key in ('label','short')) or 'labelEn' in floor and not _text(floor['labelEn'])
            or not isinstance(floor.get('rooms'),list) or not floor['rooms']):
            raise ValueError('Invalid floor')
        floor_ids.add(floor['id']);expected.add(floor['image'])
        if 'sourceSize' in floor and not _image_size(floor['sourceSize']):
            raise ValueError('Invalid source dimensions')
        if 'nowPlaying' in floor and not _pair(floor['nowPlaying']):
            raise ValueError('Invalid player position')
        placements = floor.get('placements', [])
        if not isinstance(placements,list) or len(placements)>128:
            raise ValueError('Invalid floor devices')
        for item in placements:
            if (not isinstance(item,dict) or set(item)-{'id','name','x','y','effect','kind','icon'}
                or not _key(item.get('id')) or item['id'] in placement_ids or not _text(item.get('name'))
                or not all(_pct(item.get(k)) for k in ('x','y')) or not _pair(item.get('effect'))
                or not _kind(item.get('kind')) or not _icon(item.get('icon'))):
                raise ValueError('Invalid placed device')
            placement_ids.add(item['id'])
        shutters = floor.get('shutters', [])
        if not isinstance(shutters, list) or len(shutters) > MAX_SHUTTERS_PER_FLOOR:
            raise ValueError('Invalid floor shutters')
        for shutter in shutters:
            if (not isinstance(shutter, dict)
                or set(shutter) - {'id', 'name', 'nameEn', 'x', 'y', 'width', 'height', 'endpoints', 'control', 'icon'}
                or not _key(shutter.get('id')) or shutter['id'] in shutter_ids
                or not _text(shutter.get('name')) or 'nameEn' in shutter and not _text(shutter['nameEn'])
                or not all(_pct(shutter.get(k)) for k in ('x', 'y', 'width', 'height'))
                or min(shutter['width'], shutter['height']) < 1
                or shutter['x'] + shutter['width'] > 100.000000001
                or shutter['y'] + shutter['height'] > 100.000000001):
                raise ValueError('Invalid shutter rectangle')
            endpoints=shutter.get('endpoints')
            if (('endpoints' in shutter and (not isinstance(endpoints,list) or len(endpoints)!=2
                    or not all(_pair(v) for v in endpoints) or endpoints[0]==endpoints[1]))
                or 'control' in shutter and not _pair(shutter['control']) or 'icon' in shutter and not _icon(shutter['icon'])):
                raise ValueError('Invalid shutter geometry')
            shutter_ids.add(shutter['id'])
        for room in floor['rooms']:
            geometry={'fx','fy','fx2','fy2','rx','ry','rx2','ry2','feather'}
            if (not isinstance(room,dict) or set(room)-({'id','name','nameEn','x','y','maskAsset','polygon','lightPolygon','led','demoOn','icon','kind'}|geometry)
                or not _key(room.get('id')) or room['id'] in room_ids or not _key(room.get('maskAsset'))
                or not _text(room.get('name')) or 'nameEn' in room and not _text(room['nameEn'])
                or not all(_pct(room.get(k)) for k in ('x','y')) or any(not _pct(room[k]) for k in (set(room)&geometry))
                or 'icon' in room and not _icon(room['icon']) or 'kind' in room and not _kind(room['kind'])
                or any(k in room and not _polygon(room[k]) for k in ('polygon','lightPolygon'))
                or 'demoOn' in room and not isinstance(room['demoOn'],bool)
                or 'led' in room and (not isinstance(room['led'],str) or len(room['led'])>400 or not re.fullmatch(r'M [\d.,]+(?: L [\d.,]+)+',room['led']))):
                raise ValueError('Invalid room')
            room_ids.add(room['id']);expected.add(room['maskAsset'])
    cover_floor = scene.get('coverFloor')
    if (cover_floor is not None and (not _key(cover_floor) or cover_floor not in floor_ids)) or set(assets)!=expected:
        raise ValueError('Invalid assets')
    for asset in assets.values():
        _raster(asset)
    if set(bindings)-{'cover','covers','shutters','lights','devices','scenes','placements'} or 'cover' in bindings and not _entity(bindings['cover'],{'cover'}):
        raise ValueError('Invalid bindings')
    for name,allowed,ids,limit in [('lights',{'light','switch'},room_ids,0),('covers',{'cover'},floor_ids,0),('shutters',{'cover'},shutter_ids,0),('devices',DOMAINS,room_ids,12),('scenes',QUICK_DOMAINS,floor_ids,8),('placements',PLACEMENT_DOMAINS,placement_ids,0)]:
        items=bindings.get(name,{})
        if not isinstance(items,dict) or set(items)-ids:
            raise ValueError('Invalid binding location')
        for value in items.values():
            if name == 'scenes':
                if not isinstance(value, list) or len(value) > limit:
                    raise ValueError('Invalid shortcuts')
                ids = []
                for entry in value:
                    if isinstance(entry, dict):
                        if (set(entry) - {'entity', 'name', 'icon'} or
                                'name' in entry and (not isinstance(entry['name'], str) or not entry['name'].strip() or len(entry['name'].encode('utf-16-le', 'surrogatepass')) > 200) or
                                'icon' in entry and (not isinstance(entry['icon'], str) or entry['icon'] not in QUICK_ICONS)):
                            raise ValueError('Invalid shortcut fields')
                        entry = entry.get('entity')
                    if not _entity(entry, allowed) or entry in ids:
                        raise ValueError('Invalid shortcut entity')
                    ids.append(entry)
            elif limit:
                if not isinstance(value,list) or len(value)>limit or not all(_entity(e,allowed) for e in value) or len(set(value))!=len(value):
                    raise ValueError('Invalid entity bindings')
            elif not _entity(value,allowed):
                raise ValueError('Invalid entity binding')


def _encode(home, viewers):
    document = {**home, 'viewer_ids': sorted(viewers)} if viewers else home
    return json.dumps(document, ensure_ascii=False, allow_nan=False, separators=(',', ':')).encode()


def validate_editable_home(home):
    """Apply the same portable package rules as the authenticated save."""
    if len(_encode(home, [])) > MAX_EDIT_BYTES:
        raise ValueError('Home package too large')
    validate_home(home)


def _replace(folder, filename, raw):
    if len(raw) > MAX_BYTES:
        raise ValueError('Home package too large')
    temporary = f'.genie-write-{uuid.uuid4().hex}'
    try:
        fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=folder)
        with os.fdopen(fd, 'wb') as stream:
            stream.write(raw)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, filename, src_dir_fd=folder, dst_dir_fd=folder)
        os.fsync(folder)
    finally:
        try:
            os.unlink(temporary, dir_fd=folder)
        except FileNotFoundError:
            pass
    return _revision(raw)


def save_home(config_dir, home_id, home, expected):
    if not _key(home_id):
        raise ValueError('Invalid home identifier')
    validate_editable_home(home)
    filename = f'{home_id}.json'
    with _directory(config_dir, create=True) as folder:
        try:
            current = _read_at(folder, filename)
        except FileNotFoundError:
            current = None
        if (_revision(current) if current is not None else None) != expected:
            raise Conflict
        viewers = _decode(current)[1] if current is not None else []
        return _replace(folder, filename, _encode(home, viewers))


def save_viewers(config_dir, home_id, viewers, expected):
    if not _key(home_id):
        raise ValueError('Invalid home identifier')
    checked_viewers(viewers)
    filename = f'{home_id}.json'
    with _directory(config_dir) as folder:
        current = _read_at(folder, filename)
        if _revision(current) != expected:
            raise Conflict
        home, _ = _decode(current)
        return _replace(folder, filename, _encode(home, viewers))
