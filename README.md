[![Coverage Status](https://coveralls.io/repos/github/Prashant883883/RoomRelay-Utility-Tests/badge.svg?branch=main)](https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests?branch=main)

# RoomRelay – Utility Library Tests

This repository contains selected source files and unit tests from the AT00CK37-3004 JavaScript utility library. The imaginary application used to prioritize functions is **RoomRelay**, a student accommodation listing and room-swapping platform.

## Scope and application requirements

RoomRelay needs account input validation and date handling for listing availability and move-in dates. The tests therefore focus on validation and date comparison utilities rather than attempting to test the entire library.

## MoSCoW prioritization

- **Must have:** `validation/emailValidationUtils.js`, `validation/passwordValidationUtils.js`, `dates/compareDateUtils.js`. Account creation and listing date checks depend directly on these behaviours.
- **Should have:** object, array, collection and string utilities. These support listing search, profile handling and display, but are not the first release's critical validation/date path.
- **Could have:** conversion, mathematics and general logic utilities. They may support later features such as price conversions or advanced filters.
- **Won't have in this test scope:** miscellaneous utilities unrelated to the selected RoomRelay workflows. This means excluded from the current test scope, not necessarily useless.

## Ten selected functions

1. `isEmail`
2. `hasAtSymbol`
3. `hasDomain`
4. `hasMinimumLength`
5. `hasUppercase`
6. `hasNumber`
7. `isBefore`
8. `isAfter`
9. `isSameDay`
10. `differenceInDays`

Tests include valid and invalid input, exact minimum length, same-weekday/different-date handling, and positive/negative date differences. Test expectations follow the functions' documented intent and the RoomRelay use cases.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm test
npm run coverage
```

## GitHub Actions and Coveralls

The workflow at `.github/workflows/ci.yml` runs on pushes to `main` and can also be started manually. It installs dependencies, runs the test suite, generates an LCOV coverage report, and submits it to Coveralls.

After creating the GitHub repository:
1. Add this project to Coveralls.
2. In GitHub, open **Settings → Secrets and variables → Actions**.
3. Add a repository secret named `COVERALLS_REPO_TOKEN` using the token provided by Coveralls.
4. Never commit the token or any `.env` file.
5. Push to `main`, then verify the Actions run and Coveralls report.
6. Add the Coveralls badge URL supplied by Coveralls to this README.

## Defects identified and corrections

Initial testing of the original source implementation produced 5 passing tests and 11 failing tests.

The investigation identified eight defects in the selected utility functions. Each defect was documented in a GitHub Issue before corrections were made to the copied source files in this repository.

The corrections addressed:
- Incorrect email validation.
- Incorrect return types in email and password validation functions.
- Incorrect minimum password length comparison.
- Incorrect date comparison logic.
- Incorrect same-day comparison.
- Incorrect conversion of milliseconds into days.

After applying the corrections, all 16 automated tests passed.

The original source repository was not modified. The corrected files are maintained in this testing repository.

## Coverage limitations

The final coverage report shows:
- 96.52% statement coverage.
- 96.52% line coverage.
- 100% branch coverage.
- 83.33% function coverage.

Some functions in the selected source files are not covered by the current test suite. In particular, `hasLowercase()` and `hasValidLength()` were outside the ten-function testing scope.
## Repository hygiene

`node_modules`, coverage output, `.env`, logs and macOS `.DS_Store` files are excluded through `.gitignore`.
