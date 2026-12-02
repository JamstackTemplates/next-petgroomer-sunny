import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const sampleHours: OpeningHours[] = DAYS.map(day => (day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' }));
const parlourFixture = parseOpeningHours('Tu-We 08:00–17:00; Th 08:00–19:00; Fr 08:00–17:00; Sa 08:00–15:00');
const atSample = (date: string, zone = 'America/New_York') => openingLabel(sampleHours, zone, new Date(date));
const atParlour = (date: string) => openingLabel(parlourFixture, 'America/Los_Angeles', new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(atSample('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(atSample('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(atSample('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(atSample('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(atSample('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(atSample('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('parseOpeningHours parses ranges, single days and blank schedules', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(parlourFixture.length, 7);
  assert.equal(parlourFixture[0].opens, undefined);
  assert.equal(parlourFixture[3].closes, '19:00');
  assert.equal(parlourFixture[5].closes, '15:00');
  assert.throws(() => parseOpeningHours('Mo 09:00–17:00; Mo 10:00–18:00'), /repeat Monday/);
});

test('parlour hours in America/Los_Angeles: Thursday 19:00 close, Saturday 15:00 close, Mon/Sun closed', () => {
  // Thursday 2026-11-19 (PST, UTC-8): 18:59 local = 2026-11-20T02:59:00Z, 19:00 local = 03:00Z
  assert.equal(atParlour('2026-11-20T02:59:00Z'), 'Open now · until 19:00');
  assert.equal(atParlour('2026-11-20T03:00:00Z'), 'Closed · opens Friday at 08:00');

  // Saturday 2026-11-21 (PST, UTC-8): 14:59 local = 22:59Z, 15:00 local = 23:00Z
  assert.equal(atParlour('2026-11-21T22:59:00Z'), 'Open now · until 15:00');
  assert.equal(atParlour('2026-11-21T23:00:00Z'), 'Closed · opens Tuesday at 08:00');

  // Sunday 2026-11-22 and Monday 2026-11-23 are closed
  assert.equal(atParlour('2026-11-22T20:00:00Z'), 'Closed · opens Tuesday at 08:00');
  assert.equal(atParlour('2026-11-23T20:00:00Z'), 'Closed · opens Tuesday at 08:00');
});

test('parlour hours handle March and November DST transitions in America/Los_Angeles', () => {
  // Before March 2026 DST (Spring forward is Sun 2026-03-08): Sat 2026-03-07 is PST (UTC-8)
  assert.equal(atParlour('2026-03-07T15:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(atParlour('2026-03-07T16:00:00Z'), 'Open now · until 15:00');

  // After March 2026 DST: Tue 2026-03-10 is PDT (UTC-7)
  assert.equal(atParlour('2026-03-10T14:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(atParlour('2026-03-10T15:00:00Z'), 'Open now · until 17:00');

  // Before November 2026 DST (Fall back is Sun 2026-11-01): Sat 2026-10-31 is PDT (UTC-7)
  assert.equal(atParlour('2026-10-31T14:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(atParlour('2026-10-31T15:00:00Z'), 'Open now · until 15:00');

  // After November 2026 DST: Tue 2026-11-03 is PST (UTC-8)
  assert.equal(atParlour('2026-11-03T15:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(atParlour('2026-11-03T16:00:00Z'), 'Open now · until 17:00');
});

test('missing/invalid zones or blank hours stay neutral', () => {
  assert.equal(atSample('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(atSample('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(openingLabel([], 'America/Los_Angeles'), 'See opening hours');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  if (business.hours.length) assert.doesNotThrow(() => validateHours(business.hours));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(
      () => validateHours(sampleHours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(sampleHours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(sampleHours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});
