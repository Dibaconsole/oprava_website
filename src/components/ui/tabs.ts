import type { KeyboardEvent } from 'react';

/** Arrow/Home/End navigation for a tablist: selects and focuses the target tab. */
export function onTabKey(e: KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (i: number) => void) {
  let next: number;
  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': next = (index + 1) % count; break;
    case 'ArrowLeft': case 'ArrowUp': next = (index - 1 + count) % count; break;
    case 'Home': next = 0; break;
    case 'End': next = count - 1; break;
    default: return;
  }
  e.preventDefault();
  select(next);
  (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
}
