// светлая или тёмная тема, выбор запоминаем в localStorage

import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'profile-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly current = signal<Theme>(this.readInitialTheme());

  readonly theme = this.current.asReadonly();

  constructor() {
    effect(() => {
      const theme = this.current();
      document.documentElement.dataset['theme'] = theme;

      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
      }
    });
  }

  toggle(): void {
    this.current.update((theme) => (theme === 'light' ? 'dark' : 'light'));
  }

  private readInitialTheme(): Theme {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }
}
