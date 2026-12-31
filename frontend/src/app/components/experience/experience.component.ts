import { Component, inject, signal } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILES,
  PROFILE_IMAGE_URL,
  UI_COPY,
  VOLUNTEERING,
} from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [AvatarModule, ButtonModule, CardModule, TagModule, ScrollRevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly profiles = PROFILES;
  protected readonly experiences = EXPERIENCES;
  protected readonly education = EDUCATION;
  protected readonly volunteering = VOLUNTEERING;
  protected readonly avatarUrl = PROFILE_IMAGE_URL;

  protected readonly activeExpIndex = signal(0);
  protected readonly avatarError = signal(false);

  protected selectExperience(index: number): void {
    this.activeExpIndex.set(index);
  }

  protected onAvatarError(): void {
    this.avatarError.set(true);
  }
}
