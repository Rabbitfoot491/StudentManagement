import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeFor, averageScore } from '../src/domain/grades.js';
test('grades follow score boundaries', () => {
  assert.deepEqual([null, 0, 59, 60, 70, 80, 90, 100].map(gradeFor), ['Ungraded', 'F', 'F', 'D', 'C', 'B', 'A', 'A']);
});
test('averages ignore ungraded enrollments', () => {
  assert.equal(averageScore([{ score: 80 }, { score: null }, { score: 91 }]), 85.5);
  assert.equal(averageScore([]), null);
});
