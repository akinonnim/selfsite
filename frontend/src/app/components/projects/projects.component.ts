import { Component, computed, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CarouselModule } from 'primeng/carousel';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { PROJECTS, UI_COPY } from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { ProjectItem } from '../../core/models/portfolio.models';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ButtonModule,
    CardModule,
    CarouselModule,
    DialogModule,
    TagModule,
    ScrollRevealDirective,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly projects = PROJECTS;

  protected readonly selectedTech = signal<string>('all');
  protected readonly activeProject = signal<ProjectItem | null>(null);
  protected readonly dialogVisible = signal(false);

  protected readonly availableTags = computed(() => {
    const tags = new Set<string>();
    for (const p of this.projects) {
      for (const tech of p.stack) {
        tags.add(tech);
      }
    }
    return Array.from(tags);
  });

  protected readonly filteredProjects = computed(() => {
    const filter = this.selectedTech();
    if (filter === 'all') {
      return this.projects;
    }
    return this.projects.filter((p) => p.stack.includes(filter));
  });

  protected setFilter(tag: string): void {
    this.selectedTech.set(tag);
  }

  protected openDetails(project: ProjectItem): void {
    this.activeProject.set(project);
    this.dialogVisible.set(true);
  }

  protected onDialogVisibleChange(visible: boolean): void {
    this.dialogVisible.set(visible);
    if (!visible) {
      this.activeProject.set(null);
    }
  }
}
