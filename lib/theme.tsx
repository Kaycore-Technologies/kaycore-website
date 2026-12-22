'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

/*
 * Light / dark theme. Light is the default for everyone; dark applies only when the visitor
 * has chosen it (stored as "dark"). THEME_SCRIPT runs in <head> before first paint, so there
 * is no flash. KayHealth pages ignore the dark class (see the scoped selectors in
 * styles/globals.css).
 */

const STORAGE_KEY = 'kc-theme';

export const THEME_SCRIPT = `(function(){function a(){try{var d=localStorage.getItem('${STORAGE_KEY}')==='dark';document.documentElement.classList.toggle('dark',d);}catch(e){}}a();window.__kcApplyTheme=a;})();`;

type Preference = 'light' | 'dark';

declare global {
  interface Window {
    __kcApplyTheme?: () => void;
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

/** True while the dark theme is showing. */
export function useIsDark(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  );
}

const NEXT: Record<Preference, Preference> = { light: 'dark', dark: 'light' };
const LABEL: Record<Preference, string> = { light: 'Light theme', dark: 'Dark theme' };

export function ThemeToggle({ className = '', showLabel = false }: { className?: string; showLabel?: boolean }) {
  // Read from the page's class, not from storage, so it stays right when storage is blocked.
  const preference: Preference = useIsDark() ? 'dark' : 'light';

  const choose = (next: Preference) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
      window.__kcApplyTheme?.();
    } catch {
      // Storage blocked: the choice still applies until the page is reloaded.
      document.documentElement.classList.toggle('dark', next === 'dark');
    }
  };

  const Icon = preference === 'dark' ? Moon : Sun;
  const nextLabel = LABEL[NEXT[preference]];

  return (
    <button
      type="button"
      onClick={() => choose(NEXT[preference])}
      aria-label={`${LABEL[preference]}. Switch to ${nextLabel.toLowerCase()}`}
      title={`${LABEL[preference]} (click for ${nextLabel.toLowerCase()})`}
      className={`inline-flex items-center justify-center gap-2 rounded-full text-body hover:text-navy transition-colors ${className}`}
    >
      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
      {showLabel && <span className="text-base font-medium">{LABEL[preference]}</span>}
    </button>
  );
}
