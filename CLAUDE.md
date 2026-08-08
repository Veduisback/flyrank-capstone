# Project Guidelines

## Stack

- Node.js
- JavaScript
- Git
- GitHub

## Coding Standards

- Prefer modern JavaScript (ES6+)
- Write modular and readable code
- Use async/await instead of callbacks
- Add comments only when necessary

## Git

Use Conventional Commits.

Examples:

- feat:
- fix:
- docs:
- refactor:
- chore:

## Formatting

- Use descriptive variable names.
- Keep functions focused on a single responsibility.
## Project Rules

1. All forms must define explicit validation rules for required fields,
   length limits, whitespace handling, and invalid input cases.

2. Every new form feature must include automated tests covering successful
   submission, validation failures, important edge cases, and keyboard/accessibility behavior.

3. AI-generated implementations must be verified with `npm test` and
   `npm run lint`, followed by human review of the generated code. Passing
   tests alone is not considered sufficient proof of correctness.