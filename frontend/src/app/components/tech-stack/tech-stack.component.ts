import { Component, computed, inject, signal } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { TECH_TABS, UI_COPY } from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-tech-stack',
  standalone: true,
  imports: [TabsModule, ScrollRevealDirective],
  templateUrl: './tech-stack.component.html',
  styleUrl: './tech-stack.component.css',
})
export class TechStackComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly copy = UI_COPY;
  protected readonly tabs = TECH_TABS;

  protected readonly activeTabId = signal<string>(TECH_TABS[0].id);
  protected readonly selectedItemId = signal<string>(TECH_TABS[0].items[0].id);

  protected readonly activeTab = computed(
    () => this.tabs.find((t) => t.id === this.activeTabId()) ?? this.tabs[0]
  );

  protected readonly selectedItem = computed(() => {
    const tab = this.activeTab();
    return tab.items.find((item) => item.id === this.selectedItemId()) ?? tab.items[0];
  });

  protected onTabChange(value: string | number | undefined): void {
    const tabId = String(value ?? this.tabs[0].id);
    this.activeTabId.set(tabId);
    const tab = this.tabs.find((t) => t.id === tabId);
    if (tab && tab.items.length > 0) {
      this.selectedItemId.set(tab.items[0].id);
    }
  }

  protected selectItem(itemId: string): void {
    this.selectedItemId.set(itemId);
  }
}
