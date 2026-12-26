import test from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_CONFIG } from '../config/academyConfig';
import { getISTDateParts, isAcademyOpenAtIST } from './istSchedule';

test('getISTDateParts converts UTC timestamp to IST (UTC+5:30)', () => {
  // 2026-12-28 is a Monday. 01:30 UTC == 07:00 AM IST on Monday.
  const utcDate = new Date('2026-12-28T01:30:00Z');
  const parts = getISTDateParts(utcDate);
  assert.equal(parts.dayIndex, 1);
  assert.equal(parts.hours, 7);
  assert.equal(parts.minutes, 0);
  assert.equal(parts.formattedTime, '7:00 AM IST');
});

test('isAcademyOpenAtIST handles Monday-Saturday 7:00 AM - 6:00 PM IST', () => {
  // Monday 6:59 AM IST (01:29 UTC) -> Closed
  const beforeOpen = new Date('2026-12-28T01:29:00Z');
  assert.equal(
    isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, beforeOpen).isOpen,
    false,
  );

  // Monday 7:00 AM IST (01:30 UTC) -> Open
  const atOpen = new Date('2026-12-28T01:30:00Z');
  const openStatus = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, atOpen);
  assert.equal(openStatus.isOpen, true);
  assert.equal(openStatus.currentDayKey, 'monday');

  // Saturday 5:59 PM IST (12:29 UTC on 2026-12-26) -> Open
  const satOpen = new Date('2026-12-26T12:29:00Z');
  const satStatus = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, satOpen);
  assert.equal(satStatus.isOpen, true);
  assert.equal(satStatus.currentDayKey, 'saturday');

  // Saturday 6:00 PM IST (12:30 UTC on 2026-12-26) -> Closed
  const satClosed = new Date('2026-12-26T12:30:00Z');
  assert.equal(
    isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, satClosed).isOpen,
    false,
  );
});

test('isAcademyOpenAtIST handles Sunday 7:00 AM - 10:00 AM IST', () => {
  // Sunday 2026-12-27 9:30 AM IST (04:00 UTC) -> Open
  const sunMorning = new Date('2026-12-27T04:00:00Z');
  const sunOpen = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, sunMorning);
  assert.equal(sunOpen.isOpen, true);
  assert.equal(sunOpen.currentDayKey, 'sunday');

  // Sunday 2026-12-27 10:00 AM IST (04:30 UTC) -> Closed
  const sunLate = new Date('2026-12-27T04:30:00Z');
  const sunClosed = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, sunLate);
  assert.equal(sunClosed.isOpen, false);
  assert.equal(sunClosed.currentDayKey, 'sunday');
});
