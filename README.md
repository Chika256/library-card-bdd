# Library card form, tested with BDD

![BDD tests](https://github.com/Chika256/library-card-bdd/actions/workflows/tests.yml/badge.svg)

A small GOV.UK-style form for applying for a library card, with a browser test suite written in plain English. The point of the project is to practise behaviour-driven development (BDD) and the QA work around it: each requirement starts as a user story, becomes a Given/When/Then scenario, and only then becomes code. Playwright runs the scenarios in Chromium, Firefox and WebKit, and GitHub Actions runs everything on each push and pull request.

This is a practice project. It has no connection to GOV.UK or any library, and nothing entered in the form is stored or sent.

![The form after a failed submit, with a box listing each error and a message next to each field](portfolio/library-card-bdd.png)

## Run it

You need [Node.js](https://nodejs.org) 22 or later.

```
npm install
npx playwright install chromium
npm start
```

Then open http://localhost:3000.

To run every scenario you also need the other two browsers:

```
npx playwright install
npm test
npx playwright show-report
```

| Command | What it runs |
|---|---|
| `npm test` | Every scenario in three browsers |
| `npm test -- --project chromium` | Every scenario in Chromium only |
| `npm run test:unit` | Unit tests for the validation rules |
| `npm run test:bdd` | Scenarios, without the axe accessibility checks |
| `npm run test:accessibility` | The axe accessibility checks only |

## Key files

| File | What it does |
|---|---|
| [`features/apply.feature`](features/apply.feature) | Scenarios for applying, errors and the age check |
| [`features/accessibility.feature`](features/accessibility.feature) | Scenarios for axe checks, focus and keyboard use |
| [`features/steps/`](features/steps) | The code behind each Given, When and Then |
| [`public/validate.js`](public/validate.js) | The validation rules, shared by the page and the unit tests |
| [`tests/unit/validate.test.js`](tests/unit/validate.test.js) | Unit tests for the edge cases |
| [`playwright.config.ts`](playwright.config.ts) | Turns the feature files into Playwright tests and sets the browsers |
| [`.github/workflows/tests.yml`](.github/workflows/tests.yml) | Runs unit, BDD and accessibility tests in CI |
| [`server.js`](server.js) | A small web server with no dependencies |

## How I worked

The work was planned as two short sprints, using [milestones](https://github.com/Chika256/library-card-bdd/milestones?state=all) and [user stories](https://github.com/Chika256/library-card-bdd/issues?q=label%3Auser-story).

The date of birth check shows the test-first approach. The scenarios were written first and committed while they were failing ([`0b27e96`](https://github.com/Chika256/library-card-bdd/commit/0b27e96)). The code that makes them pass is the next commit ([`7b07b47`](https://github.com/Chika256/library-card-bdd/commit/7b07b47)). The accessibility work and all four defect fixes were done in the same order.

## QA approach

| Document | What it shows |
|---|---|
| [Test strategy](docs/qa/test-strategy.md) | Scope, test levels, risks, and the definition of done |
| [Design review](docs/qa/design-review.md) | Questions settled before Sprint 2 was built |
| [Traceability](docs/qa/traceability.md) | Which test covers each acceptance criterion, and the gaps |
| [Exploratory session 1](docs/qa/exploratory-session-1.md) | The unusual input that was tried, and what it found |
| [Screen reader session 1](docs/qa/screen-reader-session-1.md) | What NVDA announced on each journey, and what it found |
| [Defect log](docs/qa/defect-log.md) | Four defects, each with an issue, a failing test and a pull request |
| [Contributing guide](CONTRIBUTING.md) | The workflow from story to review |

The most useful result came from exploratory testing. Every scenario was passing when the session found that a valid postcode with two spaces in it was refused ([#5](https://github.com/Chika256/library-card-bdd/issues/5)). Later, NVDA showed that two of the three date boxes said "invalid entry" without saying why ([#11](https://github.com/Chika256/library-card-bdd/issues/11)), which the automated accessibility checks had not picked up.

## What I would do next in a real team

- Test with people who use a screen reader, and with VoiceOver as well as NVDA. A scripted session shows what is announced, not how easy the form is to use.
- Repeat every check on a server, and add contract tests for the API between the form and the server.
- Add performance tests, and agree with the team how fast the page has to be.
- Widen the cross-browser testing to real phones, which behave differently from desktop browsers.
- Have a second person review each pull request, and hold the design review as a real conversation between business, development and testing.

## Licence

[MIT](LICENSE)
