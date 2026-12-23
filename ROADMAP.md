# Roadmap — @sorokit/ui

Accessible, themeable React components for Stellar Soroban dApps, built on
`@sorokit/core`. Priorities (tracked as GitHub issues; Stellar Wave issues
are assigned through the Drips Wave app):

1. **Tests** — component tests for the connect button/modal and toasts
   (the package currently has typecheck/build CI but no test suite).
2. **Accessibility audit** — keyboard flow, focus management and ARIA for the
   wallet modal and toasts, with fixes.
3. **Toast composition** — first-class integration between
   `useTxToast().track()` and core's `useSorobanCall` status lifecycle.
4. **Wallet coverage** — enable Albedo/xBull in the modal once the core
   adapters land; only Freighter works end to end today.
5. **Release readiness** — npm publish with provenance once `@sorokit/core`
   is published, removing the local `file:../sorokit-core` dev dependency.

Non-goals: a general-purpose design system, non-Stellar wallet support, and
custody of user keys.
