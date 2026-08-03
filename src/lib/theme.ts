/**
 * Theme + font size client helpers.
 * Theme: 'dark' | 'light' → stored in localStorage 'nw-theme', applied as class on <html>.
 * Font size: 'md' | 'lg' | 'xl' → stored in localStorage 'nw-font', applied as data-fontsize on <html>.
 */

export function initTheme() {
  const saved = localStorage.getItem('nw-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('nw-theme', theme);
}

export function toggleTheme(): 'dark' | 'light' {
  const isDark = document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', !isDark);
  localStorage.setItem('nw-theme', !isDark ? 'dark' : 'light');
  return !isDark ? 'dark' : 'light';
}

export function initFontSize() {
  const saved = localStorage.getItem('nw-font');
  document.documentElement.setAttribute('data-fontsize', saved || 'md');
}

const SIZES = ['md', 'lg', 'xl'];

export function adjustFontSize(dir: 1 | -1): string {
  const current = document.documentElement.getAttribute('data-fontsize') || 'md';
  const idx = SIZES.indexOf(current);
  const next = Math.min(2, Math.max(0, idx + dir));
  const size = SIZES[next];
  document.documentElement.setAttribute('data-fontsize', size);
  localStorage.setItem('nw-font', size);
  return size;
}
