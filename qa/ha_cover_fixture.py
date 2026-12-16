"""Two native fixture covers for a disposable Home Assistant instance."""
from homeassistant.components.cover import CoverEntity, CoverEntityFeature
from homeassistant.components.cover.const import DATA_COMPONENT


class FixtureCover(CoverEntity):
    _attr_should_poll = False
    _attr_supported_features = CoverEntityFeature.OPEN | CoverEntityFeature.CLOSE | CoverEntityFeature.SET_POSITION | CoverEntityFeature.STOP

    def __init__(self, direction, position):
        self._attr_name = f'Fixture {direction}'
        self._set(position)

    def _set(self, position):
        self._attr_current_cover_position = position
        self._attr_is_closed = position == 0

    async def async_open_cover(self, **kwargs):
        self._set(100)
        self.async_write_ha_state()

    async def async_close_cover(self, **kwargs):
        self._set(0)
        self.async_write_ha_state()

    async def async_stop_cover(self, **kwargs):
        self.async_write_ha_state()

    async def async_set_cover_position(self, **kwargs):
        self._set(kwargs['position'])
        self.async_write_ha_state()


async def add_fixture_covers(hass):
    await hass.data[DATA_COMPONENT].async_add_entities([FixtureCover('west', 0), FixtureCover('east', 100)])
