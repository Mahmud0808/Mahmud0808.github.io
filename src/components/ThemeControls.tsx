'use client';

import { useSyncExternalStore } from 'react';

import { withTransition } from '@/lib/utils/transition';

import { MoonIcon, SunIcon } from './Icons';

const CHANGE = 'theme-change';

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE, onChange);
  return () => window.removeEventListener(CHANGE, onChange);
};

const readDark = () => document.documentElement.dataset.theme !== 'light';

const syncThemeColor = () => {
  window.setTimeout(() => {
    const color = getComputedStyle(document.body).backgroundColor;
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', color));
  }, 550);
};

const ThemeControls = () => {
  const dark = useSyncExternalStore(subscribe, readDark, () => true);

  const toggleMode = () => {
    const next = readDark() ? 'light' : 'dark';
    withTransition(() => {
      if (next === 'light') document.documentElement.dataset.theme = 'light';
      else delete document.documentElement.dataset.theme;
      window.dispatchEvent(new Event(CHANGE));
    });
    save('theme', next);
    syncThemeColor();
  };

  return (
    <div className="controls">
      <button
        type="button"
        className="mode"
        onClick={toggleMode}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {dark ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
};

export default ThemeControls;
