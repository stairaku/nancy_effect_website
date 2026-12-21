import { useEffect, type RefObject } from 'react';

export function useDismissNavigation(
  root: RefObject<HTMLElement | null>,
  enabled: boolean,
  dismiss: (restoreFocus: boolean) => void,
) {
  useEffect(() => {
    if (!enabled) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss(true);
      }
    }
    function onPointer(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) dismiss(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [root, enabled, dismiss]);
}
