# Coding Standards

These standards govern code changes in this Next.js, React, and strict TypeScript repository. Apply them to new and directly touched code; do not turn a focused task into unrelated cleanup.

Documentation-only work is not governed by the code-quality sections below. Review documentation-only changes for focused content accuracy, clarity, scope, and diff correctness rather than applying code-change testing or tooling requirements.

## Before changing code

- Read the relevant implementation, nearby components and helpers, and applicable tests before editing. Follow established patterns when they fit; do not assume how a path works from its name.
- Keep the change limited to the requested behavior and the code directly needed to support it. Avoid drive-by formatting, broad rewrites, and speculative abstractions.

## Code quality and TypeScript

- Reduce meaningful duplication when a shared helper makes the code clearer. Prefer a small amount of repetition over a generic abstraction that obscures intent.
- Use clear, domain-appropriate names, direct control flow, and cohesive functions and components. Keep comments for non-obvious intent or constraints; do not narrate the code.
- Preserve strict TypeScript guarantees. Give public boundaries and non-obvious values explicit types; model uncertain data as unknown and validate or narrow it before use.
- Handle failures explicitly. Do not swallow errors or replace failure with a success-shaped fallback unless that behavior is deliberate and safe.
- Do not add `any`, `@ts-ignore`, `@ts-expect-error`, lint suppressions, or similar diagnostic bypasses without explicit maintainer approval and a narrowly scoped explanation.

## Next.js and React

- Keep Next.js components server-rendered by default. Add `"use client"` only where interactivity, browser APIs, or client-only hooks require it, and keep that boundary as close to the need as possible.
- Use effects only to synchronize with external systems. Compute derived values during render and handle user actions in event handlers rather than using effects to mirror state or trigger interaction logic.
- Declare effect dependencies correctly and include cleanup for subscriptions, timers, listeners, and other acquired resources.
- Add memoization only when measurement shows a need or a stable identity is part of a real interface contract. Do not use memoization preemptively.

## UI structure and experience

- Put app-owned UI components in the established `components/ui/atoms`, `molecules`, `organisms`, or `templates` hierarchy according to their responsibility. Keep non-UI helpers in suitable non-UI modules.
- Preserve the separate `components/ui/shadcn` boundary for shadcn components and `components/icons` for project icons. Do not casually move, rename, or replace these components; extend or adapt them in keeping with their existing role.
- Use semantic HTML, accessible names, keyboard-operable controls, and visible focus. Check UI changes at narrow and wide viewport sizes.
- Add a dependency only when it materially improves the requested solution; consider its maintenance and client-bundle cost. Measure before introducing performance complexity.

## Tests and verification

- For behavior changes, add focused automated tests at the highest useful existing seam. Reuse the repository's existing test infrastructure and patterns.
- If behavior needs coverage but no suitable test infrastructure exists, stop, propose the smallest maintainable setup, and wait for approval before continuing. Do not install a framework or proceed without required tests unless approved.
- Run the relevant tests and available quality checks for the change. Investigate failures and report any check that could not be run.
- Review the final code diff for scope, correctness, unused code, temporary files, and accidental secrets.

## Exceptions

These standards are firm. If the request or a technical constraint appears to require an exception, stop and get explicit maintainer approval before proceeding. Do not silently weaken a rule or infer approval.
