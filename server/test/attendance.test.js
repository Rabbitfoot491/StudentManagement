import test from 'node:test';
import assert from 'node:assert/strict';
import { attendanceRate, isCalendarDate } from '../src/domain/attendance.js';
test('attendance includes late arrivals', () => {
  assert.equal(attendanceRate([{ status: 'Present' }, { status: 'Late' }, { status: 'Absent' }]), 66.7);
  assert.equal(attendanceRate([]), null);
});
test('calendar dates reject impossible days', () => {
  assert.equal(isCalendarDate('2024-02-29'), true);
  assert.equal(isCalendarDate('2025-02-29'), false);
  assert.equal(isCalendarDate('2026-13-01'), false);
});
