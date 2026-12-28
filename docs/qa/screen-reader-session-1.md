# Screen reader session 1

| | |
|---|---|
| **Charter** | Explore the form with a screen reader to discover whether errors, fields and the confirmation make sense when heard, not seen |
| **Date** | 28 December 2026 |
| **Build** | Commit `647a0d5`, run locally. The fix was then checked on commit `679cbb8` |
| **Environment** | NVDA 2026.3.3 with its default reading settings, Chrome 158, Windows 11 |
| **How it was run** | A script sent key presses through NVDA and saved the text of every announcement, with the voice muted. Answers were filled in by the script. |
| **Not covered** | A person who uses a screen reader every day, how the speech sounds, other screen readers (VoiceOver, JAWS, TalkBack), and other browsers |

## What was tried

| Journey | What NVDA announced | Result |
|---|---|---|
| Read the empty form with the Down arrow | The heading, each label, "Date of birth, grouping", the hint, then Day, Month and Year | In a sensible order |
| Tab through the empty form | The label of every field. The date hint was heard on entering the date of birth | As it should be |
| Submit the empty form | "There is a problem", then all four errors as links | Announced straight away. See observation 1 |
| Follow a link in the summary | "Email address, edit, invalid entry, Enter your email address" | The field and its error are heard together |
| Tab back into the date of birth after an error | "Year, edit, invalid entry" | **No reason given.** Defect [#11](https://github.com/Chika256/library-card-bdd/issues/11) |
| Submit as someone under 16 | "You must be 16 or over to apply" | As it should be |
| Correct a postcode and submit again | "Application complete, heading, level 1" | As it should be |
| Read on from the confirmation | "Your reference number", then the reference | As it should be. See observation 2 |

## Defect found

- [#11](https://github.com/Chika256/library-card-bdd/issues/11) Month and Year do not say what is wrong to a screen reader

The first fix linked the error to the date of birth group, which is the GOV.UK pattern. Every automated test passed, but listening again showed that the error was no longer read when jumping between fields with NVDA's `F` key. The final fix keeps the hint on the group and links the error to all three boxes. After it, NVDA gave the reason at every box, both with Tab and with `F`.

## Observations, not raised as defects

1. The error summary is read twice after a submit: once because focus moves to it, and once because it is an alert. GOV.UK's arrangement, with the alert inside the focused box, was also read twice. The alert is kept, because another screen reader may not read the box when it receives focus.
2. The reference number is not read until the user moves down from the heading.
3. The page title does not change after an error or on the confirmation. This was already noted in [exploratory session 1](exploratory-session-1.md).
4. Once, while jumping between fields, the Year box was announced without its label. It did not happen again in three more tries.

## Next session

Ask someone who uses a screen reader to apply for a card, and repeat the journeys with VoiceOver on an iPhone.
