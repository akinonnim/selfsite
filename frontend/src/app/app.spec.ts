import { TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { App } from './app';
import { AkinEarthyPreset } from './core/theme/akin-theme.preset';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  };
}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        MessageService,
        providePrimeNG({
          theme: {
            preset: AkinEarthyPreset,
            options: { darkModeSelector: '[data-theme="dark"]' },
          },
        }),
      ],
    }).compileComponents();
  });

  it('should create the portfolio app with PrimeNG', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the hero headline and PrimeNG feedback form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('DESENVOLVEDOR FULL STACK');
    expect(compiled.querySelector('form.feedback-form')).toBeTruthy();
  });
});
