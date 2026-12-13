[![Coverage Status](https://coveralls.io/repos/github/Prashant883883/RoomRelay-Utility-Tests/badge.svg?branch=main&refresh=20261212)](https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests?branch=main)

# RoomRelay – Utility Library Testing

## 1. Project Overview

This repository contains selected source files and unit tests from the **AT00CK37-3004 JavaScript utility library**.

The example application used for this exercise is **RoomRelay**, an imaginary student accommodation listing and room-swapping platform. It helps students find accommodation or arrange room swaps with other students.

The purpose of the project was to identify utility functions that would be important for RoomRelay, prioritise the library files, write unit tests, report defects in the original implementations, and assess the reliability of the selected functions.

The project also uses GitHub for version control, GitHub Actions for automated testing, and Coveralls for code coverage reporting.

## 2. Application Requirements and Testing Scope

RoomRelay's basic workflows include creating a student account, entering an email address and password, publishing a room, and providing availability or move-in dates.

The testing therefore focuses on:

- Email validation.
- Password validation.
- Date comparison and day-difference calculations.

The exercise does not implement the RoomRelay application and does not test the entire utility library. It focuses on three selected source files:

- `src/validation/emailValidationUtils.js`
- `src/validation/passwordValidationUtils.js`
- `src/dates/compareDateUtils.js`

## 3. MoSCoW Prioritisation

The original utility library contains **47 JavaScript source files in ten folders**. All 47 files were prioritised using the MoSCoW method.

| Priority | Number of files | Reason |
|---|---:|---|
| Must have | 3 | Email validation, password validation and date comparison directly support account creation and room availability checks. |
| Should have | 25 | These files support useful operations such as handling profiles, lists, collections, strings and other date or validation tasks. |
| Could have | 14 | Conversion, logic and mathematics may support later features, but are not essential to the selected first workflows. |
| Won't have | 5 | Miscellaneous utilities are outside the current RoomRelay testing scope. |

“Won't have” means outside the scope of this exercise. It does not mean that these utilities are unnecessary for every application.

### Complete file prioritisation

The file paths below are relative to the original library's `src/` directory.

**Must have (3)**

- `dates/compareDateUtils.js`
- `validation/emailValidationUtils.js`
- `validation/passwordValidationUtils.js`

**Should have (25)**

- `arrays/basicArrayUtils.js`
- `arrays/filterArrayUtils.js`
- `arrays/searchArrayUtils.js`
- `arrays/sortArrayUtils.js`
- `arrays/transformArrayUtils.js`
- `collections/arrayCollectionUtils.js`
- `collections/frequencyCollectionUtils.js`
- `collections/groupCollectionUtils.js`
- `collections/mapCollectionUtils.js`
- `collections/setCollectionUtils.js`
- `dates/addDateUtils.js`
- `dates/basicDateUtils.js`
- `dates/formatDateUtils.js`
- `objects/basicObjectUtils.js`
- `objects/compareObjectUtils.js`
- `objects/mergeObjectUtils.js`
- `objects/pathObjectUtils.js`
- `objects/transformObjectUtils.js`
- `strings/caseUtils.js`
- `strings/formatUtils.js`
- `strings/searchUtils.js`
- `strings/splitUtils.js`
- `strings/trimUtils.js`
- `validation/numberValidationUtils.js`
- `validation/stringValidationUtils.js`

**Could have (14)**

- `conversion/numberConversionUtils.js`
- `conversion/stringConversionUtils.js`
- `conversion/temperatureUtils.js`
- `conversion/timeConversionUtils.js`
- `logic/booleanUtils.js`
- `logic/comparisonUtils.js`
- `logic/guardUtils.js`
- `logic/rangeUtils.js`
- `logic/truthTableUtils.js`
- `math/advancedMathUtils.js`
- `math/basicMathUtils.js`
- `math/numberUtils.js`
- `math/roundingUtils.js`
- `math/statisticsUtils.js`

**Won't have in the current testing scope (5)**

- `miscellaneous/colorUtils.js`
- `miscellaneous/fileUtils.js`
- `miscellaneous/formatUtils.js`
- `miscellaneous/idUtils.js`
- `miscellaneous/urlUtils.js`

## 4. Ten Critical Functions Selected

Ten functions were selected from the three Must-have files for the main test scope.

| No. | Function | Source file |
|---:|---|---|
| 1 | `isEmail()` | `emailValidationUtils.js` |
| 2 | `hasAtSymbol()` | `emailValidationUtils.js` |
| 3 | `hasDomain()` | `emailValidationUtils.js` |
| 4 | `hasMinimumLength()` | `passwordValidationUtils.js` |
| 5 | `hasUppercase()` | `passwordValidationUtils.js` |
| 6 | `hasNumber()` | `passwordValidationUtils.js` |
| 7 | `isBefore()` | `compareDateUtils.js` |
| 8 | `isAfter()` | `compareDateUtils.js` |
| 9 | `isSameDay()` | `compareDateUtils.js` |
| 10 | `differenceInDays()` | `compareDateUtils.js` |

Two additional password-validation functions, `hasValidLength()` and `hasLowercase()`, were also tested during the work. The final suite therefore exercises **12 functions** across the same three source files.

## 5. Testing Approach and Test Cases

The project uses Node.js's built-in test runner (`node:test`) and the strict assertion module (`node:assert/strict`). The test files are:

- `test/validation.test.js`
- `test/dates.test.js`

The 20 test cases cover the following behaviour:

### Email and password validation

| Function | Test scenarios |
|---|---|
| `isEmail()` | Accepts `student@example.com`; rejects `student.example.com`. |
| `hasAtSymbol()` | Returns `true` when `@` is present and `false` when it is absent. |
| `hasDomain()` | Accepts a non-empty domain after `@`; rejects `student@` and an address without `@`. |
| `hasMinimumLength()` | Accepts `abcd1234` when the minimum is 8; rejects `abc123` when the minimum is 8. |
| `hasUppercase()` | Detects uppercase letters in `RoomRelay1`; returns `false` for `roomrelay1`. |
| `hasNumber()` | Detects a digit in `RoomRelay1`; returns `false` for `RoomRelay`. |
| `hasValidLength()` | Accepts `student`; rejects `abcde` and `abc`. |
| `hasLowercase()` | Detects lowercase letters in `RoomRelay`; returns `false` for `ROOMRELAY123`. |

### Date comparison

| Function | Test scenarios |
|---|---|
| `isBefore()` | Checks that 10 December 2026 is before 12 December 2026. |
| `isAfter()` | Checks that 12 December 2026 is after 10 December 2026. |
| `isSameDay()` | Checks two times on 10 December 2026 and confirms that they are the same calendar day. |
| `isSameDay()` | Checks 7 December and 14 December 2026 and confirms that the same weekday in different weeks is not the same date. |
| `differenceInDays()` | Checks a positive difference of 2 days and a negative difference of -2 days when the dates are reversed. |

The test suite contains **20 test cases**. Some test cases include more than one assertion, so the number of assertions is higher than the number of test cases.

## 6. Defects Identified and Reported

Testing exposed eight problems in the original implementations. Each finding was documented as a GitHub issue. The corresponding copied source code in this testing repository was corrected, and regression tests were used to check the expected behaviour.

The eight reported defects were:

1. `isEmail()` incorrectly rejected conventional valid email addresses.
2. `hasAtSymbol()` returned a numeric index instead of a Boolean value.
3. `hasDomain()` incorrectly accepted an address without an `@` symbol.
4. `hasMinimumLength()` required one additional character beyond the specified minimum.
5. `hasNumber()` returned a match array instead of a Boolean value.
6. `isBefore()` used the wrong comparison operator.
7. `isSameDay()` compared weekdays instead of actual calendar dates.
8. `differenceInDays()` used an incorrect calculation when converting milliseconds into days.

All eight issues were reported through the repository's GitHub Issues section and are now closed.

## 7. Bug Corrections

After documenting the defects, the corresponding functions were corrected in the copied source files in this repository. The corrections included:

- Improving the basic email format validation.
- Returning Boolean values from email and password validation functions.
- Correcting the minimum password length comparison.
- Correcting the date comparison operator.
- Comparing year, month and day when checking whether dates are the same.
- Correcting the milliseconds-to-days calculation.

The original source repository was not modified. The corrected implementations are maintained in this testing repository.

## 8. Final Test Results

The final local test execution and the successful GitHub Actions run showed the following results:

| Metric | Result |
|---|---:|
| Total test cases | 20 |
| Passed | 20 |
| Failed | 0 |
| Skipped | 0 |
| Cancelled | 0 |
| Pass rate | 100% |

All implemented test cases passed after the identified defects were corrected.

## 9. Code Coverage

The project uses `c8` to measure code coverage. The final local coverage output for the three selected source files showed:

| Coverage metric | Result |
|---|---:|
| Statement coverage | 100% |
| Branch coverage | 100% |
| Function coverage | 100% |
| Line coverage | 100% |

Coveralls also reported **100.0% coverage**, with **115 of 115 relevant lines** and **16 of 16 branches** covered across the three files.

These results apply only to the three selected source files. They must not be interpreted as 100% coverage of all 47 files in the original utility library. High coverage also does not prove that every possible input or real application scenario is correct.

## 10. GitHub Actions and Continuous Integration

GitHub Actions was configured to automate the testing process. The workflow file is:

`.github/workflows/ci.yml`

The workflow:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the test and coverage script.
5. Generates an LCOV coverage report.
6. Uploads the coverage report to Coveralls.
7. Marks the workflow as failed if the tests fail.

The workflow runs automatically when changes are pushed to the `main` branch. It can also be started manually using `workflow_dispatch`.

The final workflow run completed successfully.

## 11. Coveralls Integration

Coveralls is connected to the GitHub repository and receives the LCOV report generated by `c8`.

The dashboard displays the coverage result for the three selected source files. The coverage badge at the top of this README links to the Coveralls dashboard.

**Coveralls dashboard:**  
https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests

## 12. Repository Structure

The project is organised as follows:

```text
RoomRelay-Utility-Tests/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── dates/
│   │   └── compareDateUtils.js
│   └── validation/
│       ├── emailValidationUtils.js
│       └── passwordValidationUtils.js
├── test/
│   ├── dates.test.js
│   └── validation.test.js
├── .gitignore
├── ISSUES_TO_VERIFY.md
├── README.md
├── SOURCE_NOTES.md
├── package-lock.json
└── package.json
```

## 13. Running the Tests Locally

The project uses Node.js 24 and npm.

Clone the repository:

```bash
git clone https://github.com/Prashant883883/RoomRelay-Utility-Tests.git
```

Enter the project directory:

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

For the limited RoomRelay workflows covered by this exercise, the selected utility functions have good test evidence. The final suite passed all 20 tests, and the three selected source files reached 100% statement, branch, function and line coverage. The eight identified problems were reported and addressed in the copied source files, and the regression tests passed.

However, the complete AT00CK37-3004 utility library cannot be considered production-ready based on this exercise alone. Only three of the 47 source files were tested. The remaining 44 files have not been verified by this test suite. Additional tests, code review and security checks would be needed before using the wider library in a production application.

The tested functions are suitable for further integration testing in a RoomRelay prototype. Future work could include:

- Adding more edge-case tests.
- Testing invalid and unusual date inputs.
- Testing additional validation scenarios.
- Expanding coverage to other important utility modules.
- Performing integration testing with actual RoomRelay application workflows.

## 15. Repository Hygiene

The `.gitignore` file excludes unnecessary and potentially sensitive files from version control, including `node_modules`, coverage output, `.env` files, log files and macOS `.DS_Store` files.

This helps keep the repository organised and avoids committing local dependencies or sensitive configuration information.

## 16. Project Links

- **GitHub repository:** https://github.com/Prashant883883/RoomRelay-Utility-Tests
- **GitHub Actions:** https://github.com/Prashant883883/RoomRelay-Utility-Tests/actions
- **Coveralls dashboard:** https://coveralls.io/github/Prashant883883/RoomRelay-Utility-Tests
- **Original utility library:** https://github.com/petri-rantanen/AT00CK37-3004

**Project:** RoomRelay – Utility Library Testing  
**Application:** Student accommodation listing and room-swapping platform
