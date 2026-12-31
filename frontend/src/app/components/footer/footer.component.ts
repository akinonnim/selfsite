import { Component, inject } from '@angular/core';
import { UI_COPY } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly currentYear = new Date().getFullYear();
}
