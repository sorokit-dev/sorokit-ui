# Changelog

All notable changes to `@sorokit/ui` are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); pre-1.0 minor
releases may change the API.

## [Unreleased]

### Added
- `ROADMAP.md` and `examples/` documenting where the component set is going
  and how to compose it with `@sorokit/core`.

## [0.1.0]

### Added
- `ConnectButton` + `WalletModal` (Radix dialog, wallet icons for Freighter,
  Albedo, xBull) with connected-address state.
- Transaction toasts: `ToastProvider`, `TxToast`, `useTxToast().track()`
  pending/success/failed lifecycle.
- Tailwind preset and CSS-variable theme tokens with light/dark themes
  (see `THEME.md`); `Button`/`Modal` primitives; `useWalletState` wrapper.
- CI: typecheck + build against a sibling checkout of `@sorokit/core`,
  verifying published entry points and stylesheet exist.
