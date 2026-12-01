# Domain Docs

How engineering skills should consume this repo's domain documentation.

## Before exploring

Read `GLOSSARY.md` at the repository root before work that depends on domain language.

If `docs/adr/` exists, read ADRs that touch the area being changed. If any domain documentation is absent, proceed without blocking or automatically creating it.

## File structure

This is a single-context repository:

```text
/
├── GLOSSARY.md
├── docs/
│   ├── adr/
│   └── agents/
└── src/
```

## Use the glossary vocabulary

Use the terms defined in `GLOSSARY.md`. Do not silently replace a defined term with a synonym that the glossary marks for avoidance.

If a needed concept is absent, reconsider whether it belongs in the project vocabulary or note it for domain-modeling work.

## Flag ADR conflicts

If proposed work contradicts an existing ADR, surface the conflict explicitly instead of silently overriding it.
