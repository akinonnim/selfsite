import { Injectable, effect, signal } from '@angular/core';
import { Language, LocalizedText } from '../models/portfolio.models';

const STORAGE_KEY = 'akin-portfolio-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Language>(this.getInitialLanguage());

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current === 'pt' ? 'pt-BR' : 'en';
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, current);
      }
    });
  }

  toggle(): void {
    this.lang.update((current) => (current === 'pt' ? 'en' : 'pt'));
  }

  t(text: LocalizedText): string {
    return text[this.lang()];
  }

  private getInitialLanguage(): Language {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') {
        return saved;
      }
    }
    return 'pt';
  }
}
