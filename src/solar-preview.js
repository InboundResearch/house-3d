// NOAA fractional-year solar position approximation, evaluated in UTC.
// https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF
const radians = degrees => degrees * Math.PI / 180;
const degrees = angle => angle * 180 / Math.PI;
const minute = 60_000;
const formatters = new Map();

function formattersFor(timeZone) {
  if (!formatters.has(timeZone)) {
    formatters.set(timeZone, {
      date: new Intl.DateTimeFormat('en-CA', {
        timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
      }),
      offset: new Intl.DateTimeFormat('en', { timeZone, timeZoneName: 'longOffset' }),
      time: new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }),
    });
  }
  return formatters.get(timeZone);
}

export function localDate(timeZone, now = new Date()) {
  const parts = Object.fromEntries(formattersFor(timeZone).date.formatToParts(now)
    .map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function localInstant(date, time, timeZone) {
  const nominal = Date.parse(`${date}T${time}:00Z`);
  const { offset } = formattersFor(timeZone);
  function adjust(at) {
    const zone = offset.formatToParts(at).find(part => part.type === 'timeZoneName').value;
    const match = /^GMT([+-])(\d\d):(\d\d)$/.exec(zone);
    if (!match) return nominal;
    const [, sign, hours, minutes] = match;
    return nominal - (sign === '+' ? 1 : -1) * (60 * Number(hours) + Number(minutes)) * minute;
  }
  const first = adjust(nominal), second = adjust(first);
  // A skipped clock time on the spring transition advances by the gap.
  return new Date(adjust(second) === first ? Math.max(first, second) : second);
}

export function solarPosition(instant, latitude, longitude) {
  const year = instant.getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const phase = 2 * Math.PI * (instant - start - 720 * minute) / (Date.UTC(year + 1, 0, 1) - start);
  const sin = Math.sin(phase), cos = Math.cos(phase);
  const sin2 = Math.sin(2 * phase), cos2 = Math.cos(2 * phase);
  const equation = 229.18 * (.000075 + .001868 * cos - .032077 * sin - .014615 * cos2 - .040849 * sin2);
  const declination = .006918 - .399912 * cos + .070257 * sin - .006758 * cos2 + .000907 * sin2
    - .002697 * Math.cos(3 * phase) + .00148 * Math.sin(3 * phase);
  const utcMinutes = 60 * instant.getUTCHours() + instant.getUTCMinutes() + instant.getUTCSeconds() / 60;
  const hourAngle = radians((utcMinutes + equation + 4 * longitude) / 4 - 180);
  const latitudeRad = radians(latitude);
  const east = -Math.cos(declination) * Math.sin(hourAngle);
  const north = Math.sin(declination) * Math.cos(latitudeRad)
    - Math.cos(declination) * Math.sin(latitudeRad) * Math.cos(hourAngle);
  const up = Math.sin(declination) * Math.sin(latitudeRad)
    + Math.cos(declination) * Math.cos(latitudeRad) * Math.cos(hourAngle);
  return {
    azimuth: (degrees(Math.atan2(east, north)) + 360) % 360,
    elevation: degrees(Math.asin(Math.max(-1, Math.min(1, up)))),
  };
}

export function previewSun({ mode, date, time, cloud, latitude, longitude, timeZone }) {
  const position = instant => solarPosition(instant, latitude, longitude);
  const presetTime = mode === 'night' ? '22:00' : '14:00';
  let instant = localInstant(date, mode === 'custom' ? time : presetTime, timeZone);
  if (mode === 'sunrise') {
    let low = +localInstant(date, '00:00', timeZone), high = +localInstant(date, '12:00', timeZone);
    // Use low morning sun so the preview shows direct, raking light.
    while (high - low > minute) {
      const middle = (low + high) / 2;
      if (position(new Date(middle)).elevation < 4) low = middle;
      else high = middle;
    }
    instant = new Date(high);
  }
  return {
    sun: { attributes: position(instant) },
    weather: { attributes: { cloud_coverage: mode === 'custom' ? cloud : mode === 'cloudy' ? 100 : 0 } },
    localTime: formattersFor(timeZone).time.format(instant),
  };
}
