import { flushSync } from 'react-dom';
import { useTheme } from 'next-themes';

// Switches between the light and dark theme with an animation from src/app/theme-change.css
export function useThemeChange() {
  const { resolvedTheme, setTheme } = useTheme();

  function changeTheme(button: HTMLElement) {
    const root = document.documentElement;
    if ('themeChange' in root.dataset) return; // the previous animation is still playing

    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isStill || !document.startViewTransition) return setTheme(newTheme);

    const { left, top, width, height } = button.getBoundingClientRect();
    root.style.setProperty('--theme-x', `${left + width / 2}px`);
    root.style.setProperty('--theme-y', `${top + height / 2}px`);
    root.dataset.themeChange = '';

    // The browser compares the page before and after the callback, so the theme can't change later
    const transition = document.startViewTransition(() => flushSync(() => setTheme(newTheme)));
    transition.finished.finally(() => {
      delete root.dataset.themeChange;
      root.style.removeProperty('--theme-x');
      root.style.removeProperty('--theme-y');
    });
  }

  return { changeTheme };
}
