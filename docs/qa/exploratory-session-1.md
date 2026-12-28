# Exploratory session 1

| | |
|---|---|
| **Charter** | Explore the form with unusual input to discover validation gaps |
| **Date** | 28 December 2026 |
| **Build** | Commit `52d66d8`, run locally |
| **Environment** | Chromium 161 (Playwright), Windows 11 |
| **How it was run** | A script drove the real page, and each result was noted. Screenshots were also reviewed. |
| **Not covered** | Screen readers, real phones, and browsers other than Chromium |

Each input below was entered on a form where every other answer was valid.

## What was tried

| Area | Tried | Result |
|---|---|---|
| Name | `O'Brien` (straight and curly apostrophe), `Zoë`, `李小龍`, spaces at each end, 500 letters | Accepted, as it should be |
| Name | `12345`, `-`, a single invisible character | Accepted. See observation 1 |
| Email | Capital letters, spaces at each end, `o'brien@example.com`, accented domain | Accepted, as it should be |
| Email | `test@example..com`, `test@example.com,`, `te,st@example.com`, `<test@example.com>`, `.test@example.com`, `test@-example.com` | **Accepted, but should be refused.** Defect [#6](https://github.com/Chika256/library-card-bdd/issues/6) |
| Postcode | `ig87ad`, spaces at each end | Accepted, as it should be |
| Postcode | `IG8  7AD` (two spaces), `IG8-7AD`, `IG8 7AD.`, a non-breaking space | **Refused, but should be accepted.** Defect [#5](https://github.com/Chika256/library-card-bdd/issues/5) |
| Postcode | `GIR 0AA`, `BFPO 801` | Refused. Out of scope, agreed in the [design review](design-review.md) |
| Postcode | `QQ1 1AA`, `ZZ99 9ZZ` (right format, not real) | Accepted. Only the format is checked, agreed in the design review |
| Date of birth | 29 February in 2000, 2001 and 1900 | Only 2000 accepted, which is correct |
| Date of birth | Turns 16 today, tomorrow, and yesterday | Today and yesterday accepted, tomorrow refused, which is correct |
| Date of birth | Born 29 February 2012, with the clock set to 28 and then 29 February 2028 | Refused, then accepted, which is correct |
| Date of birth | `March`, `Mar`, or a two-digit year | "Date of birth must be a real date". See observation 2 |
| Date of birth | 1 January 1000 and 1 January 1850 | **Accepted, but should be questioned.** Defect [#7](https://github.com/Chika256/library-card-bdd/issues/7) |
| Submitting | Double click, and Enter pressed twice | One confirmation, and the reference number did not change |
| Submitting | Fix one error of four and submit again | Three errors left, and the fixed field was no longer marked as wrong |
| Submitting | Reload after the confirmation | Back to an empty form |
| Submitting | JavaScript turned off | Shows "Method not allowed", and nothing was added to the web address. Accepted risk in the design review |
| Keyboard | Tab order from the error summary, Enter on an error link, Space on the button | Logical order, focus moved to the right field, form submitted |
| Display | 320 pixels wide, and high contrast (forced colours) mode | No sideways scrolling, and everything stayed readable |

## Defects raised

- [#5](https://github.com/Chika256/library-card-bdd/issues/5) Valid postcode refused when it has extra spaces or punctuation
- [#6](https://github.com/Chika256/library-card-bdd/issues/6) Email addresses with obvious typing mistakes are accepted
- [#7](https://github.com/Chika256/library-card-bdd/issues/7) Date of birth hundreds of years ago is accepted

All three are in the [defect log](defect-log.md).

## Observations, not raised as defects

1. The name field accepts anything that is not blank. This is deliberate, because rules about names tend to refuse real people.
2. GOV.UK suggests accepting months as words, such as "March". This would be a small improvement.
3. The browser tab still says "Apply for a library card" when there are errors and after the confirmation. GOV.UK adds "Error: " to the start of the title, which helps screen reader users.

## Next session

Repeat the error and confirmation journeys with a screen reader (NVDA with Firefox or Chrome), which the automated checks cannot replace. Done in [screen reader session 1](screen-reader-session-1.md).
