"""Genie Floorplan's local, authenticated Home Assistant integration."""
from __future__ import annotations

import asyncio
from pathlib import Path
import re

import probatio as vol
from homeassistant.components import websocket_api
from homeassistant.components.http import StaticPathConfig

from .storage import Conflict, DOMAIN, KEY, read_home, save_home


def _home_id(value):
    if not isinstance(value, str) or not KEY.fullmatch(value) or value in {'constructor', 'prototype'}:
        raise vol.Invalid('Invalid home identifier')
    return value


def _revision(value):
    if value is not None and (not isinstance(value,str) or not re.fullmatch(r'[a-f0-9]{64}',value)):
        raise vol.Invalid('Invalid revision')
    return value


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/get_home', vol.Required('home_id'): _home_id})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_get_home(hass, connection, msg):
    """Return one configured home only to an HA administrator."""
    try:
        home,_ = await hass.async_add_executor_job(read_home, hass.config.config_dir, msg['home_id'])
    except (OSError, ValueError, TypeError, RecursionError):
        connection.send_error(msg['id'], 'home_unavailable', 'Floorplan is unavailable')
        return
    connection.send_result(msg['id'], home)


@websocket_api.websocket_command({vol.Required('type'): 'genie_floorplan/get_editable', vol.Required('home_id'): _home_id})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_get_editable(hass, connection, msg):
    try:
        home,revision = await hass.async_add_executor_job(read_home, hass.config.config_dir, msg['home_id'], True)
    except (OSError, ValueError, TypeError, RecursionError):
        connection.send_error(msg['id'], 'home_unavailable', 'Floorplan is unavailable')
        return
    connection.send_result(msg['id'], {'home': home, 'revision': revision})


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


async def async_setup(hass, config):
    card = Path(__file__).with_name('card.js')
    await hass.http.async_register_static_paths([
        StaticPathConfig('/genie-floorplan/card.js', str(card), False),
    ])
    hass.data[DOMAIN] = asyncio.Lock()
    for command in (_ws_get_home, _ws_get_editable, _ws_save_home):
        websocket_api.async_register_command(hass, command)
    return True
