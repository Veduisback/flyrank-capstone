# AI Development Workflow Comparison

## Round 1: Vague Prompt

For the first implementation, I used a deliberately vague prompt:

> "Build a settings form for this React app with validation. Make it look good and make it work."

The AI was given no file references, architecture guidance, validation rules, accessibility requirements, edge cases, or verification instructions. The result was a functional settings implementation, but the AI had to make many decisions independently. The implementation used an existing multi-tab settings structure and did not provide the same explicit verification workflow as the second round.

## Round 2: Structured Prompt

For the second implementation, I used a detailed specification covering the existing React/Vite structure, display-name and email validation, theme options, submission behavior, accessibility, edge cases, code-quality constraints, and a required verification step. The resulting implementation introduced a dedicated `SettingsForm` component and CSS, added `SettingsForm.test.jsx`, configured Vitest, and added a test setup file.

The difference is visible in the Git diff: the detailed branch added a 208-line `SettingsForm.jsx`, a 140-line stylesheet, and a 171-line test suite. It also added Vitest and Testing Library configuration. At the same time, several of the previous settings-tab components were removed or consolidated.

## Correctness and Verification

The structured workflow produced a stronger verification process. The detailed branch has 10 automated tests covering initial values, required fields, whitespace-only names, length limits, invalid email, successful submission, keyboard interaction, and accessibility attributes. `npm test` passed all 10 tests and `npm run lint` reported zero warnings and errors.

However, testing did not replace human review. During code review I found an email-validation regex issue where the generated pattern used `.` instead of `\.`. The tests passed despite this, demonstrating that passing AI-generated tests does not guarantee correctness.

## Accessibility and Edge Cases

The structured prompt explicitly required labels, keyboard usability, validation messaging, and ARIA attributes. These requirements resulted in dedicated tests for keyboard interaction and accessibility attributes. It also explicitly defined edge cases such as whitespace-only names and name length limits, making them less likely to be overlooked.

## Review Effort

The detailed prompt required more planning and specification up front, but it reduced ambiguity and produced a clearer verification process. The vague approach was faster to start but required more judgment about what "good" meant. The main lesson is that detailed prompting is not simply about generating more code; it is about reducing ambiguity, defining acceptance criteria, and forcing a verification loop.

## Conclusion

For future capstone work, I will use the structured workflow: inspect the repository, make a short plan, define constraints and edge cases, implement, test, lint, and then perform human review. AI-generated tests are useful evidence, but they will not be treated as proof that the implementation is correct.