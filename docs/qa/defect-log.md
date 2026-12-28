# Defect log

| ID | Summary | Severity | Priority | Status | Found by | Fixed in | Tests that cover it |
|---|---|---|---|---|---|---|---|
| [#5](https://github.com/Chika256/library-card-bdd/issues/5) | Valid postcode refused when it has extra spaces or punctuation | Medium | High | Closed | [Exploratory session 1](exploratory-session-1.md) | [PR #8](https://github.com/Chika256/library-card-bdd/pull/8) | `@bug-5` Accepting a valid postcode however it is spaced, plus unit tests |
| [#6](https://github.com/Chika256/library-card-bdd/issues/6) | Email addresses with obvious typing mistakes are accepted | Medium | High | Closed | [Exploratory session 1](exploratory-session-1.md) | [PR #9](https://github.com/Chika256/library-card-bdd/pull/9) | Rejecting invalid details (two new examples), plus unit tests |
| [#7](https://github.com/Chika256/library-card-bdd/issues/7) | Date of birth hundreds of years ago is accepted | Low | Medium | Closed | [Exploratory session 1](exploratory-session-1.md) | [PR #10](https://github.com/Chika256/library-card-bdd/pull/10) | `@bug-7` Rejecting a mistyped year of birth, plus unit tests |
| [#11](https://github.com/Chika256/library-card-bdd/issues/11) | Month and Year do not say what is wrong to a screen reader | Low | Medium | Closed | [Screen reader session 1](screen-reader-session-1.md) | [PR #12](https://github.com/Chika256/library-card-bdd/pull/12) | `@bug-11` Every date of birth box says what is wrong |

**Open defects:** none.

## What the defects have in common

The first three were in the validation rules, and none broke a scenario that already existed. The scenarios covered the acceptance criteria, but the criteria did not mention unusual spacing, near-miss email addresses or an oldest age. The lesson for the next story is to ask "what is the nearest wrong answer, and the strangest right one?" during the design review.

The fourth was only found by listening. The page had no axe violations and the error was linked to a field, but only to one box out of three.
