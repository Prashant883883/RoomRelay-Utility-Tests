import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isBefore, isAfter, isSameDay, differenceInDays
} from '../src/dates/compareDateUtils.js';

const earlier = new Date('2026-12-10T12:00:00Z');
const later = new Date('2026-12-12T12:00:00Z');

test('isBefore: earlier date is before later date', () => {
  assert.equal(isBefore(earlier, later), true);
});
test('isAfter: later date is after earlier date', () => {
  assert.equal(isAfter(later, earlier), true);
});
test('isSameDay: two times on the same calendar date are equal', () => {
  assert.equal(
    isSameDay(new Date('2026-12-10T08:00:00Z'), new Date('2026-12-10T19:00:00Z')),
    true
  );
});
test('isSameDay: same weekday in different weeks is not the same date', () => {
  assert.equal(isSameDay(new Date('2026-12-07T12:00:00Z'), new Date('2026-12-14T12:00:00Z')), false);
});
test('differenceInDays: returns a positive day count', () => {
  assert.equal(differenceInDays(later, earlier), 2);
});
test('differenceInDays: returns a negative count when dates are reversed', () => {
  assert.equal(differenceInDays(earlier, later), -2);
});
