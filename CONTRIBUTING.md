# How work gets done here

1. **Story.** Every change starts as a GitHub issue that says who needs it and why.
2. **Acceptance criteria.** Write them in the issue as Given/When/Then, before any code.
3. **Scenario.** Turn each criterion into a scenario in `features/`, tagged with the story number (for example `@story-3`). Run it and check that it fails for the right reason. Commit it.
4. **Code.** Write just enough to make the scenario pass. Put edge cases in the unit tests, which are faster.
5. **Pull request.** Work on a branch, fill in the QA checklist and link the issue with "Fixes #N".
6. **Review.** Merge only when CI is green and the checklist is complete. In a team, someone other than the author reviews it.

## Defects

Raise an issue with the bug report template. Add a scenario that reproduces the problem, then fix it through a pull request. Record it in [docs/qa/defect-log.md](docs/qa/defect-log.md).

## Before you push

```
npm run test:unit
npm test
```

Do not use `.only` or `.skip` to get a green run. CI rejects `.only`.
