# Playwright Type-Safe Claims

![CI](https://github.com/g4-Tu-Nguyen/playwright-typesafe-claims/actions/workflows/ci.yml/badge.svg)

UI and API tests for a mock insurance claims app.
Goal: catch test mistakes at compile time, before the suite runs.

## Architecture

    tests/ui, tests/api        business scenarios only
            |
            v
    src/pages   src/api   src/data
    locators    HTTP      test data
            |
            v
    src/types                  single source of domain types
            ^
            |
    type-tests                 fail the build if a type gets looser

Dependencies go one way. Page objects never call the API.

## Run it

    npm ci
    npx playwright install chromium
    npm run check

The mock app starts automatically. No account or VPN is needed.

## Highlights

- Strict TypeScript, no `any` in src or tests
- Typed claim status, columns and tags: a typo is a compile error
- Each test creates its own data and can run alone or in parallel
- CI order: typecheck, lint, format, tests

## Decisions and trade-offs

| Decision              | Why                       | Cost                             |
| --------------------- | ------------------------- | -------------------------------- |
| Union types, not enum | Matches API JSON directly | No reverse mapping               |
| No BasePage           | Only one page so far      | Revisit when 3 pages share logic |

## Roadmap

- [ ] Generic DataTable and test data builder
- [ ] API client with runtime validation (Zod)
- [ ] Fixtures with automatic cleanup

## How I use AI

I write the first version myself, then ask AI to review it.
I only merge code I can explain.
