# Test strategy and plan

## What is being tested

A one-page form for a library card. The people who matter most are residents who have a right to a card and must not be blocked, and library staff who rely on the details being usable.

**In scope:** the validation rules, error messages, confirmation page, keyboard use, WCAG 2.2 AA checks that can be automated, and Chromium, Firefox and WebKit.

**Out of scope:** storing or sending applications (the demo does neither), checking that a postcode or email address really exists, load testing, and formal accessibility auditing.

## Test levels

| Level | What it checks | Tool | When it runs |
|---|---|---|---|
| Unit | Every rule and edge case in `validate.js` | Node's built-in test runner | Every push and pull request |
| BDD browser tests | Each acceptance criterion, as a user would meet it | Playwright with playwright-bdd | Every push and pull request, in three browsers |
| Accessibility | WCAG 2.2 A and AA rules on the form, error and confirmation states | axe-core | Every push and pull request, in three browsers |
| Screen reader | What is announced, and when | NVDA with Chrome, and written notes | When the form or its errors change |
| Exploratory | What nobody thought to write down | A charter and notes | Once per sprint, before release |

Most checks are unit tests because they run in well under a second. Browser tests are kept for what only a browser can show: that the page, the rules and the focus work together.

## Risks

| Risk | Likelihood | Impact | How it is tested |
|---|---|---|---|
| A valid postcode is refused, so a real user is blocked | Medium | High | Unit tests for every standard format and for odd spacing, plus `@bug-5` scenarios |
| Errors are not announced to screen reader users | Medium | High | Scenarios check that focus moves to the summary and that each field is linked to its error. Checked with NVDA in [screen reader session 1](screen-reader-session-1.md) |
| Someone under 16 is accepted | Low | High | Scenarios for the day of and the day before a 16th birthday, plus unit tests for leap years |
| Someone who is 16 today is refused | Medium | Medium | The same birthday scenarios |
| An email typing mistake is accepted, so the user hears nothing | Medium | Medium | Unit tests for common mistakes. A mistake that is still a valid address, such as `gmial.com`, cannot be caught this way |
| A real name is refused | Low | High | Unit tests with apostrophes, accents, hyphens and non-Latin letters |
| The form cannot be used without a mouse | Low | High | A scenario that completes the form using only the keyboard |
| Tests fail or pass wrongly because the date moved on | Medium | Medium | Ages are worked out from today in scenarios, and unit tests use a fixed date |

## Entry criteria

- The story has acceptance criteria written as Given/When/Then.
- Design questions have been answered in a design review.
- The app starts locally and the previous CI run is green.

## Exit criteria and definition of done

- Every acceptance criterion has a passing test, shown in the [traceability table](traceability.md).
- Unit, BDD and accessibility tests all pass in CI.
- No high-severity defects are open, and any others are in the [defect log](defect-log.md).
- An exploratory session has been run and written up.

## Test data

Synthetic data only. Email addresses use `example.com`, which is reserved for examples. The project author's own name is used as a sample applicant. No other personal data appears in the repo.

## Managing defects

Each defect gets a GitHub issue with steps, expected and actual results, severity and priority. A failing test is committed before the fix, and the fix arrives in a pull request that closes the issue.
