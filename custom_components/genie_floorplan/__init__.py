"""Genie Floorplan's local, authenticated Home Assistant integration."""
from __future__ import annotations

import asyncio
from pathlib import Path
import re

import probatio as vol
from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.components.http import StaticPathConfig

from .storage import Conflict, DOMAIN, KEY, checked_viewers, read_home, save_home, save_viewers


def _home_id(value):
    if not isinstance(value, str) or not KEY.fullmatch(value) or value in {'constructor', 'prototype'}:
        raise vol.Invalid('Invalid home identifier')
    return value


def _revision(value):
    if value is not None and (not isinstance(value,str) or not re.fullmatch(r'[a-f0-9]{64}',value)):
        raise vol.Invalid('Invalid revision')
    return value


def _member_bindings(bindings, user):
    def visible(value):
        return isinstance(value, str) and user.permissions.check_entity(value, POLICY_READ)

    filtered = {}
    if visible(bindings.get('cover')):
        filtered['cover'] = bindings['cover']
    for key in ('lights', 'covers', 'shutters', 'placements', 'devices', 'scenes'):
        entries = bindings.get(key)
        if not isinstance(entries, dict):
            continue
        if key in ('lights', 'covers', 'shutters', 'placements'):
            filtered[key] = {location: value for location, value in entries.items() if visible(value)}
        else:
            filtered[key] = {location: [eid for eid in value if visible(eid)]
                             for location, value in entries.items() if isinstance(value, list)}
    return filtered


async def _viewer_options(hass):
    return [{'id': user.id, 'name': user.name or 'Unnamed user'}
            for user in await hass.auth.async_get_users()
            if user.is_active and not user.system_generated and not user.is_admin]


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/get_home', vol.Required('home_id'): _home_id})
@websocket_api.async_response
async def _ws_get_home(hass, connection, msg):
    """Authorize the authenticated HA user before returning a private map."""
    user = connection.user
    if not user.is_active or user.system_generated:
        connection.send_error(msg['id'], 'unauthorized', 'Floorplan is unavailable')
        return
    try:
        home, _, viewers = await hass.async_add_executor_job(read_home, hass.config.config_dir, msg['home_id'])
    except (OSError, ValueError, TypeError, RecursionError):
        if user.is_admin:
            connection.send_error(msg['id'], 'home_unavailable', 'Floorplan is unavailable')
        else:
            connection.send_error(msg['id'], 'unauthorized', 'Floorplan is unavailable')
        return
    if not user.is_admin:
        if user.id not in viewers:
            connection.send_error(msg['id'], 'unauthorized', 'Floorplan is unavailable')
            return
        home['bindings'] = _member_bindings(home['bindings'], user)
    connection.send_result(msg['id'], home)


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/get_editable', vol.Required('home_id'): _home_id})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_get_editable(hass, connection, msg):
    try:
        home, revision, viewers = await hass.async_add_executor_job(read_home, hass.config.config_dir, msg['home_id'], True)
    except (OSError, ValueError, TypeError, RecursionError):
        connection.send_error(msg['id'], 'home_unavailable', 'Floorplan is unavailable')
        return
    connection.send_result(msg['id'], {'home': home, 'revision': revision, 'viewer_ids': viewers, 'viewer_options': await _viewer_options(hass)})


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/save_home', vol.Required('home_id'): _home_id,
                                  vol.Required('revision'): _revision, vol.Required('home'): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_save_home(hass, connection, msg):
    try:
        async with hass.data[DOMAIN]:
            revision = await hass.async_add_executor_job(save_home, hass.config.config_dir, msg['home_id'], msg['home'], msg['revision'])
    except Conflict:
        connection.send_error(msg['id'], 'revision_conflict', 'Floorplan changed in another editor')
        return
    except (OSError, ValueError, TypeError, RecursionError, UnicodeError):
        connection.send_error(msg['id'], 'home_not_saved', 'Floorplan could not be saved')
        return
    connection.send_result(msg['id'], {'revision': revision})


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/save_viewers', vol.Required('home_id'): _home_id,
                                  vol.Required('revision'): _revision, vol.Required('viewer_ids'): list})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_save_viewers(hass, connection, msg):
    try:
        viewers = checked_viewers(msg['viewer_ids'])
        if not set(viewers) <= {user['id'] for user in await _viewer_options(hass)}:
            raise ValueError('User is unavailable')
    except ValueError:
        connection.send_error(msg['id'], 'invalid_viewers', 'Choose active non-admin Home Assistant users')
        return
    try:
        async with hass.data[DOMAIN]:
            revision = await hass.async_add_executor_job(save_viewers, hass.config.config_dir, msg['home_id'], viewers, msg['revision'])
    except Conflict:
        connection.send_error(msg['id'], 'revision_conflict', 'Floorplan changed in another editor')
        return
    except (OSError, ValueError, TypeError, RecursionError):
        connection.send_error(msg['id'], 'home_not_saved', 'Viewer permissions could not be saved')
        return
    connection.send_result(msg['id'], {'revision': revision})


async def async_setup(hass, config):
    card = Path(__file__).with_name('card.js')
    await hass.http.async_register_static_paths([
        StaticPathConfig('/genie-floorplan/card.js', str(card), False),
    ])
    hass.data[DOMAIN] = asyncio.Lock()
    for command in (_ws_get_home, _ws_get_editable, _ws_save_home, _ws_save_viewers):
        websocket_api.async_register_command(hass, command)
    return True
