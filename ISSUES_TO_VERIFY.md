# Candidate findings to verify and report as GitHub issues

These are source-code observations that should be reproduced by running the tests. Create GitHub issues only after confirming the behaviour.

1. `isEmail()` appears to return the negation of the `@`-presence check, so a conventional address may be rejected.
2. `hasAtSymbol()` returns `String.indexOf()`'s numeric index rather than a boolean.
3. `hasDomain()` may treat an address with no `@` as having a domain because the second split part is `undefined`, which is not equal to an empty string.
4. `hasMinimumLength()` compares against `length + 1`, requiring one extra character.
5. `hasNumber()` returns a regular-expression match result (string/array or null), not a boolean.
6. `isBefore()` uses the same greater-than comparison as `isAfter()`.
7. `isSameDay()` compares weekday numbers only, so dates one week apart may be treated as the same day.
8. `differenceInDays()` uses an incorrect arithmetic order for converting milliseconds to days.

Suggested issue titles:
- `isEmail rejects valid email addresses`
- `hasAtSymbol does not return a boolean`
- `hasDomain accepts an address without a domain separator`
- `hasMinimumLength requires one extra character`
- `hasNumber does not return a boolean`
- `isBefore uses the wrong comparison direction`
- `isSameDay compares weekdays instead of calendar dates`
- `differenceInDays calculates an incorrect day difference`

Do not claim these are confirmed runtime defects until the relevant test demonstrates them.
