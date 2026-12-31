import { Component, inject, signal } from '@angular/core';
import { PROFILE_IMAGE_URL, UI_COPY } from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly profileImageUrl = PROFILE_IMAGE_URL;
  protected readonly avatarError = signal(false);

  protected readonly quickFacts = [
    {
      icon: 'pi pi-graduation-cap',
      label: { pt: 'Formação', en: 'Education' },
      value: { pt: 'ADS — Fatec Zona Sul', en: 'ADS — Fatec Zona Sul' },
    },
    {
      icon: 'pi pi-globe',
      label: { pt: 'Idiomas', en: 'Languages' },
      value: { pt: 'PT • EN (Fluente) • ES', en: 'PT • EN (Fluent) • ES' },
    },
    {
      icon: 'pi pi-code',
      label: { pt: 'Stack Atual', en: 'Current Stack' },
      value: { pt: 'Java 21 • Spring 3 • Angular', en: 'Java 21 • Spring 3 • Angular' },
    },
  ];

  protected onAvatarError(): void {
    this.avatarError.set(true);
  }
}
