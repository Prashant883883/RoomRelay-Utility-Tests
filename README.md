[![Coverage Status](https://coveralls.io/repos/github/Prashant883883/RoomRelay-Utility-Tests/badge.svg?branch=main&refresh=20261212)](https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests?branch=main)

# RoomRelay – Utility Library Testing

## 1. Project Overview

This repository contains selected source files and unit tests from the AT00CK37-3004 JavaScript utility library.

The imaginary application used to prioritise functions is **RoomRelay**, a student accommodation listing and room-swapping platform.

The purpose of this project is to identify important utility functions for RoomRelay, prioritise them, implement unit tests, identify software defects, and evaluate the reliability of the selected functions.

The project also demonstrates automated testing, GitHub version control, continuous integration using GitHub Actions, and code coverage monitoring using Coveralls.

## 2. Scope and Application Requirements

RoomRelay requires reliable account input validation and date handling for accommodation listings, availability periods, and move-in dates.

For this reason, the testing focuses on two main areas:

- Email and password validation.
- Date comparison and day difference calculations.

Instead of testing the entire utility library, ten functions were selected based on their relevance to the application's requirements.

Three source files were selected:

- `src/validation/emailValidationUtils.js`
- `src/validation/passwordValidationUtils.js`
- `src/dates/compareDateUtils.js`

## 3. MoSCoW Prioritisation

The MoSCoW method was used to prioritise the utility library files according to their importance for RoomRelay.

### Must Have

- Email validation utilities.
- Password validation utilities.
- Date comparison utilities.

These functions are important for account creation and handling accommodation availability and move-in dates.

### Should Have

- Object utilities.
- Array utilities.
- Collection utilities.
- String utilities.

These functions can support listing search, profile management, and displaying accommodation information.

### Could Have

- Conversion utilities.
- Mathematics utilities.
- General logic utilities.

These may support additional features in future versions, such as price conversions and advanced filtering.

### Won't Have in the Current Testing Scope

- Miscellaneous utilities unrelated to the selected RoomRelay workflows.

These functions are excluded from the current testing scope, but this does not mean they are unnecessary for every possible application.

## 4. Ten Selected Functions

Ten functions were selected for unit testing.

| No. | Function | Source file |
|---:|---|---|
| 1 | `isEmail()` | emailValidationUtils.js |
| 2 | `hasAtSymbol()` | emailValidationUtils.js |
| 3 | `hasDomain()` | emailValidationUtils.js |
| 4 | `hasMinimumLength()` | passwordValidationUtils.js |
| 5 | `hasUppercase()` | passwordValidationUtils.js |
| 6 | `hasNumber()` | passwordValidationUtils.js |
| 7 | `isBefore()` | compareDateUtils.js |
| 8 | `isAfter()` | compareDateUtils.js |
| 9 | `isSameDay()` | compareDateUtils.js |
| 10 | `differenceInDays()` | compareDateUtils.js |

The tests cover valid and invalid input, Boolean return values, exact minimum password length, same-weekday/different-date handling, and positive and negative date differences.

Test expectations follow the functions' documented intent and the RoomRelay use cases.

## 5. Testing Approach

The project uses the built-in Node.js testing framework, `node:test`, together with Node.js assertion utilities.

The test files are:

- `test/validation.test.js`
- `test/dates.test.js`

The tests check whether the selected functions behave according to their documented purpose and the requirements of RoomRelay.

Examples of tested scenarios include:

- Accepting a conventional email address.
- Rejecting an email address without an @ symbol.
- Checking whether a domain is present.
- Accepting a password exactly at the minimum required length.
- Detecting uppercase letters and numeric characters.
- Comparing earlier and later dates.
- Checking whether two dates belong to the same calendar day.
- Calculating positive and negative differences between dates.

A total of 16 automated test cases were implemented.

## 6. Defects Identified and Reported

During the initial testing of the original source implementation, the test suite produced:

- 5 passing tests.
- 11 failing tests.

Investigation identified eight defects in the selected utility functions. Each identified defect was documented in a separate GitHub Issue before corrections were made to the copied source files in this repository.

The reported defects were:

1. `isEmail()` incorrectly rejected conventional valid email addresses.
2. `hasAtSymbol()` returned a numeric index instead of a Boolean value.
3. `hasDomain()` incorrectly accepted an address without an @ symbol.
4. `hasMinimumLength()` required one additional character beyond the specified minimum.
5. `hasNumber()` returned a match array instead of a Boolean value.
6. `isBefore()` used the wrong comparison operator.
7. `isSameDay()` compared weekdays instead of actual calendar dates.
8. `differenceInDays()` used an incorrect calculation when converting milliseconds into days.

All eight defects were reported through the repository's GitHub Issues section.

## 7. Bug Corrections

After documenting the defects, the corresponding functions were corrected in the copied source files in this repository.

The corrections included:

- Improving the basic email format validation.
- Returning Boolean values from email and password validation functions.
- Correcting the minimum password length comparison.
- Correcting the date comparison operator.
- Comparing year, month, and day when checking whether dates are the same.
- Correcting the milliseconds-to-days calculation.

The original source repository was not modified. The corrected implementations are maintained in this testing repository.

After applying the corrections, the complete test suite was executed again.

All 16 tests passed.

## 8. Final Test Results

The final local test execution produced the following results:

| Metric | Result |
|---|---:|
| Total tests | 16 |
| Passed | 16 |
| Failed | 0 |
| Skipped | 0 |
| Pass rate | 100% |

All implemented test cases passed after the identified defects were corrected.

The latest GitHub Actions workflow execution also completed successfully.

## 9. Code Coverage

The project uses the `c8` coverage tool to measure how much of the source code is executed during testing.

The final local coverage report showed:

| Coverage metric | Result |
|---|---:|
| Statement coverage | 96.52% |
| Branch coverage | 100% |
| Function coverage | 83.33% |
| Line coverage | 96.52% |

All three selected source files were included in the coverage report.

The date utility file achieved 100% coverage across all reported metrics.

Some functions were not covered by the current test suite. In particular, `hasLowercase()` and `hasValidLength()` were outside the selected ten-function testing scope.

The Coveralls dashboard also displays an aggregate coverage figure of approximately 96.90%, rounded to 97%. This is distinct from the local line and statement coverage figures.

Coverage results indicate how much code was executed during testing. High coverage alone does not prove that every possible input or behaviour is correct.

## 10. GitHub Actions and Continuous Integration

GitHub Actions was configured to automate the testing process.

The workflow configuration is located at:

`.github/workflows/ci.yml`

The workflow runs automatically when changes are pushed to the `main` branch. It can also be started manually.

The workflow performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs project dependencies.
4. Runs the automated test suite.
5. Generates an LCOV coverage report.
6. Uploads coverage information to Coveralls.
7. Reports a failed workflow if the tests fail.

The workflow was successfully executed after the source code corrections were committed.

The latest GitHub Actions run completed successfully.

## 11. Coveralls Integration

Coveralls was integrated with the GitHub repository to monitor code coverage.

The coverage badge is displayed at the top of this README.

The Coveralls dashboard provides information about:

- Overall coverage.
- Line coverage.
- Branch coverage.
- Newly added or modified lines.
- Coverage history across builds.

The latest report was successfully uploaded following the corrected source code commit.

**Coveralls dashboard:**

https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests

## 12. Repository Structure

The repository is organised as follows:

```text
RoomRelay-Utility-Tests/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   ├── dates/
│   │   └── compareDateUtils.js
│   │
│   └── validation/
│       ├── emailValidationUtils.js
│       └── passwordValidationUtils.js
│
├── test/
│   ├── dates.test.js
│   └── validation.test.js
│
├── .gitignore
├── ISSUES_TO_VERIFY.md
├── README.md
├── SOURCE_NOTES.md
├── package-lock.json
└── package.json
```

## 13. Running the Tests Locally

The project requires Node.js 24 and npm.

Clone the repository:

```bash
git clone https://github.com/Prashant883883/RoomRelay-Utility-Tests.git
```

Navigate into the project directory:

```bash
cd RoomRelay-Utility-Tests
```

Install the dependencies:

```bash
npm ci
```

Run the unit tests:

```bash
npm test
```

Generate the coverage report:

```bash
npm run coverage
```

## 14. Production Readiness Considerations

The selected utility functions are important for RoomRelay's account validation and date handling.

The initial tests revealed eight defects that could affect these application workflows. These defects were documented, corrected in the copied source files, and verified using the automated test suite.

The final test execution achieved 16 passing tests and 96.52% local line coverage.

However, these results only apply to the selected functions and implemented test cases. The entire utility library has not been tested, and additional testing would be needed before relying on the library in a production application.

Potential future improvements include:

- Adding more edge-case tests.
- Testing invalid and unusual date inputs.
- Testing additional validation scenarios.
- Expanding coverage to other important utility modules.
- Performing integration testing with actual RoomRelay application workflows.

## 15. Repository Hygiene

The `.gitignore` file excludes unnecessary and potentially sensitive files from version control, including:

- `node_modules`
- Coverage output.
- `.env` files.
- Log files.
- macOS `.DS_Store` files.

This helps keep the repository organised and avoids committing local dependencies or sensitive configuration information.

## 16. Project Links

**GitHub repository:**

https://github.com/Prashant883883/RoomRelay-Utility-Tests

**Coveralls dashboard:**

https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests

**Project:** RoomRelay – Utility Library Testing

**Application:** Student accommodation listing and room-swapping platform
