# Example: connect button + transaction toast

```tsx
import { ToastProvider, ConnectButton, useTxToast } from '@sorokit/ui';
import '@sorokit/ui/styles.css';

function IncrementButton({ increment }: { increment: () => Promise<unknown> }) {
  const { track } = useTxToast();
  return (
    <button onClick={() => track(increment(), { label: 'Increment' })}>
      Increment
    </button>
  );
}

export function App({ increment }: { increment: () => Promise<unknown> }) {
  return (
    <ToastProvider>
      <header>
        <ConnectButton />
      </header>
      <IncrementButton increment={increment} />
    </ToastProvider>
  );
}
```

`track()` shows a pending toast immediately and switches it to success or
failed when the promise settles; it re-throws, so callers keep their own
error handling. Pair it with a promise-returning wrapper around
`useSorobanCall` from `@sorokit/core` (direct composition is a tracked
roadmap item). Dark mode: toggle the `dark` class on an ancestor element.
