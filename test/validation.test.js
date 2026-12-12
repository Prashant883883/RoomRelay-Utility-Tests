import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isEmail, hasAtSymbol, hasDomain, hasValidLength
} from '../src/validation/emailValidationUtils.js';
import {
  hasMinimumLength, hasUppercase, hasLowercase, hasNumber
} from '../src/validation/passwordValidationUtils.js';

test('isEmail: accepts a conventional email address', () => {
  assert.equal(isEmail('student@example.com'), true);
});
test('isEmail: rejects an address without an @ symbol', () => {
  assert.equal(isEmail('student.example.com'), false);
});
test('hasAtSymbol: returns true when @ is present', () => {
  assert.equal(hasAtSymbol('student@example.com'), true);
});
test('hasAtSymbol: returns false when @ is absent', () => {
  assert.equal(hasAtSymbol('student.example.com'), false);
});
test('hasDomain: accepts a non-empty domain after @', () => {
  assert.equal(hasDomain('student@example.com'), true);
});
test('hasDomain: rejects a missing or empty domain', () => {
  assert.equal(hasDomain('student@'), false);
  assert.equal(hasDomain('student.example.com'), false);
});
test('hasMinimumLength: accepts a password exactly at the minimum', () => {
  assert.equal(hasMinimumLength('abcd1234', 8), true);
});
test('hasMinimumLength: rejects a password shorter than the minimum', () => {
  assert.equal(hasMinimumLength('abc123', 8), false);
});
test('hasUppercase: detects uppercase characters', () => {
  assert.equal(hasUppercase('RoomRelay1'), true);
  assert.equal(hasUppercase('roomrelay1'), false);
});
test('hasNumber: returns a boolean and detects digits', () => {
  assert.equal(hasNumber('RoomRelay1'), true);
  assert.equal(hasNumber('RoomRelay'), false);
});
test('hasValidLength: accepts strings longer than 5 characters', () => {
  assert.equal(hasValidLength('student'), true);
});

test('hasValidLength: rejects strings with 5 or fewer characters', () => {
  assert.equal(hasValidLength('abcde'), false);
  assert.equal(hasValidLength('abc'), false);
});
test('hasLowercase: detects lowercase characters', () => {
  assert.equal(hasLowercase('RoomRelay'), true);
});

test('hasLowercase: returns false when no lowercase characters exist', () => {
  assert.equal(hasLowercase('ROOMRELAY123'), false);
});
