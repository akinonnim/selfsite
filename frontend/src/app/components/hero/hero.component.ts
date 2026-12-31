import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import {
  CV_FILE_PATH,
  HERO_SPECIALTIES,
  PROFILE_IMAGE_URL,
  UI_COPY,
} from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly specialties = HERO_SPECIALTIES;
  protected readonly profileImageUrl = PROFILE_IMAGE_URL;
  protected readonly cvPath = CV_FILE_PATH;
  protected readonly imageError = signal(false);

  protected onImageError(): void {
    this.imageError.set(true);
  }
}
