# Design review: Sprint 2

**Written:** before any Sprint 2 code, straight after Sprint 1 was finished.
**Stories:** [#3 Only accept applicants aged 16 or over](https://github.com/Chika256/library-card-bdd/issues/3) and [#4 Use the form with a keyboard or screen reader](https://github.com/Chika256/library-card-bdd/issues/4).

This is a "three amigos"-style review: it looks at the design from the business, development and testing points of view and settles open questions before they turn into defects. This is a solo project, so it was not a meeting between three people. In a team, each question would go to the person named in the "Who I would ask" column.

## Questions and decisions

| # | Question or risk | Who I would ask | Decision |
|---|---|---|---|
| 1 | How is age worked out on a birthday? Dividing days by 365 is wrong around leap years. | Business | A person is 16 from the start of their 16th birthday. Compare calendar dates (year, month, day), never a number of days. |
| 2 | One date picker, or three boxes? | Design | Three boxes (Day, Month, Year) in a group called "Date of birth". This is the GOV.UK pattern for dates people know by heart, and it avoids scrolling a calendar back many years. |
| 3 | The story does not say what happens with a date that does not exist, such as 31 February. "Enter your date of birth" would confuse someone who did enter one. | Business, content design | **Gap in the requirements.** Add a third message: "Date of birth must be a real date". |
| 4 | JavaScript's `Date` turns 31 February into 3 March, and the year 98 into 1998. | Development | After building the date, check that the day, month and year have not changed. The year must have four digits. |
| 5 | What if only part of the date is filled in? | Content design | Treat it as missing: "Enter your date of birth". GOV.UK suggests a message naming the missing part, which would be a later improvement. |
| 6 | What about a date in the future? | Business | The person is under 16, so they see "You must be 16 or over to apply". No extra message. |
| 7 | How can tests check ages without going out of date? | Testing | The "aged N" step works out the date from today. The validation function takes "today" as an input, so unit tests can use fixed dates. |
| 8 | Which postcode formats are valid? | Business | All standard UK formats, in upper or lower case, with or without the space. Only the format is checked, not whether the postcode exists. Special codes such as `GIR 0AA` are out of scope. |
| 9 | Should answers be trimmed? | Development | Yes, spaces at the start and end are ignored in every field. People often paste them in by accident. |
| 10 | Should errors link to the fields? | Accessibility | Yes. `validate` currently returns only messages, so it must also return which field each one belongs to. For date of birth, the link goes to the Day box. |
| 11 | How will a screen reader user know that something went wrong? | Accessibility | Focus moves to the summary, which also has `role="alert"`. Each field shows its own error, linked with `aria-describedby`. |
| 12 | The form disappears when it is accepted. Where does focus go? | Accessibility | To the "Application complete" heading. Otherwise keyboard and screen reader users are left at the top of the page with no message. |
| 13 | `validate` lives inside the page script, so it can only be tested through a browser. | Development, testing | Move it to its own module that runs in both the browser and Node, then unit test the edge cases there. |

## Accepted risks

- **All checks run in the browser**, using the device's own clock. Someone could get around the age check by changing their clock. A real service must repeat every check on the server.
- **The form needs JavaScript.** Without it, submitting shows an error page. The form uses `method="post"` so that personal details never end up in the web address.

## What changed later

Two decisions turned out to be incomplete when the form was explored. The table above is left as it was written.

- **Decision 8, postcodes:** extra spaces, hyphens, dashes, brackets and full stops are now accepted too ([#5](https://github.com/Chika256/library-card-bdd/issues/5)).
- **Not asked at all:** there was no oldest age. Dates 120 or more years ago are now refused ([#7](https://github.com/Chika256/library-card-bdd/issues/7)).
