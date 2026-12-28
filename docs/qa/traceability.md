# Requirements traceability

Each acceptance criterion and the tests that cover it. Scenarios carry the story number as a tag, so you can run one story on its own:

```
npx bddgen
npx playwright test --grep @story-3
```

| Story | Acceptance criterion | Scenarios | Unit tests |
|---|---|---|---|
| [#1 Apply online](https://github.com/Chika256/library-card-bdd/issues/1) | AC1: a valid application is accepted | Successful application; Accepting a valid postcode however it is spaced | accepts valid details; accepted names, emails and postcodes |
| | AC2: I get a reference number | Successful application (checks the full `LIB-` format) | None, the reference is only made in the browser |
| [#2 See all my errors](https://github.com/Chika256/library-card-bdd/issues/2) | AC1: every missing answer is listed | Submitting an empty form | lists every missing answer in the order of the form |
| | AC2: an email in the wrong format is rejected | Rejecting invalid details, examples 1 to 3 | email address: rejected examples |
| | AC3: a postcode that is not from the UK is rejected | Rejecting invalid details, example 4 | postcode: rejected examples |
| [#3 Aged 16 or over](https://github.com/Chika256/library-card-bdd/issues/3) | AC1: date of birth is required | Submitting an empty form | treats an incomplete date as missing |
| | AC2: applicants under 16 are rejected | Rejecting applicants under 16; Rejecting someone the day before their 16th birthday | turns 16 tomorrow; date in the future; born on 29 February |
| | AC3: applicants aged 16 or over are accepted | Successful application; Accepting someone on their 16th birthday | turns 16 today; first moment of their 16th birthday |
| | Added by the design review: the date must exist | Rejecting a date that does not exist | dates that are not real |
| | Added by defect #7: no more than 120 years ago | Rejecting a mistyped year of birth | turns 120 tomorrow; would be 120 today |
| [#4 Keyboard or screen reader](https://github.com/Chika256/library-card-bdd/issues/4) | AC1: no detectable accessibility failures | The form, error page and confirmation page have no detectable accessibility failures | None |
| | AC2: I am taken to my errors | Focus moves to the error summary | None |
| | AC3: errors link to their fields | Each error links to its field, one example per field | None |
| | Added by defect #11: every date box gives the reason | Every date of birth box says what is wrong | None |
| | AC4: the form works without a mouse | Applying with only a keyboard | None |

## Gaps

| Gap | Why | What would close it |
|---|---|---|
| Only NVDA with Chrome has been tried, using a script | Other screen readers behave differently, and a script cannot judge how easy the form is to use. See [screen reader session 1](screen-reader-session-1.md) | A session with someone who uses a screen reader, and one with VoiceOver |
| The date of birth error does not say which part is wrong | The error link always goes to Day, but Month or Year may be the one that is wrong | Name the part that is wrong and link to it, as GOV.UK does |
| The form needs JavaScript | Accepted in the [design review](design-review.md) | Repeat the checks on a server |
