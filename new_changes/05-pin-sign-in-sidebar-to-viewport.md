# 07: Keep Sign-In Footer Pinned to Bottom-Left While Scrolling

- **Date:** 2026-12-08
- **Status:** Active (present in project)
- **Request:** Keep the sign-in section (`Current user` and `Signed in as (dev)` dropdown) fixed at the bottom-left of the screen while scrolling up or down, instead of stretching to the bottom of tall pages.

## Files Modified
- `client/components/layout/SideNav.tsx`: Changed the desktop sidebar classes from `md:min-h-screen` to `md:sticky md:top-0 md:h-screen md:w-56 md:self-start md:overflow-y-auto` so the sidebar stays pinned to the viewport height and its `mt-auto` footer remains at the bottom-left while scrolling.
- `client/components/layout/AppNav.tsx`: Updated `NavFallback` to match (`md:sticky md:top-0 md:h-screen md:w-56 md:self-start`).

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
