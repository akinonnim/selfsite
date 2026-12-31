import { Component, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { SERVICES, UI_COPY } from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CardModule, ScrollRevealDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly services = SERVICES;

  protected getPrimeIcon(id: string): string {
    switch (id) {
      case 'frontend':
        return 'pi pi-code';
      case 'backend':
        return 'pi pi-server';
      default:
        return 'pi pi-sliders-h';
    }
  }
}
