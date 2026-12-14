// Fixed preview lighting needs neither site coordinates nor a live connection.
export function previewDaylight(mode = 'sunny') {
  const night = mode === 'night';
  const dusk = mode === 'dusk';
  return {
    // Set the simulated twilight sky intensity independently of the midday preview.
    ...(dusk ? { renderEV: -3.5 } : {}),
    sun: { state: night || dusk ? 'below_horizon' : 'above_horizon',
      attributes: { azimuth: 135, elevation: night ? -20 : dusk ? -2 : 40 } },
    weather: { state: night || dusk ? 'clear-night' : mode === 'cloudy' ? 'cloudy' : 'sunny',
      attributes: { cloud_coverage: mode === 'cloudy' ? 100 : 0 } },
  };
}

// The existing panel accepts a small state/asset adapter. No HA API is called.
export function previewState(bindings, mediaBase) {
  const { sun, weather } = previewDaylight();
  return {
    config: { location_name: bindings.title },
    states: {
      [bindings.daylight.sun_entity]: sun,
      [bindings.daylight.weather_entity]: weather,
      ...Object.fromEntries(bindings.lights.map(({ entity_id }) =>
        [entity_id, { state: 'on', attributes: {} }])),
    },
    fetchWithAuth: (assetPath, options) => {
      const name = new URL(assetPath, mediaBase).pathname.split('/').at(-1);
      return fetch(new URL(name + new URL(assetPath, mediaBase).search, mediaBase), options);
    },
  };
}
