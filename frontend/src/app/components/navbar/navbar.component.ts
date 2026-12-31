import { Component, HostListener, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { NAV_ITEMS, UI_COPY } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { ThemeService } from '../../core/services/theme.service';
import { TerminalModalComponent } from '../terminal-modal/terminal-modal.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ButtonModule, DrawerModule, TerminalModalComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly themeService = inject(ThemeService);

  protected readonly navItems = NAV_ITEMS;
  protected readonly copy = UI_COPY;
  protected readonly drawerVisible = signal(false);
  protected readonly terminalVisible = signal(false);
  protected readonly activeSection = signal('about');
  protected readonly scrollProgress = signal(0);
  protected readonly isScrolled = signal(false);

  protected openDrawer(): void {
    this.drawerVisible.set(true);
  }

  protected closeDrawer(): void {
    this.drawerVisible.set(false);
  }

  protected openTerminal(): void {
    this.terminalVisible.set(true);
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    const scrollY = window.scrollY;
    this.isScrolled.set(scrollY > 12);

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
    this.scrollProgress.set(pct);

    const scrollPos = scrollY + 140;
    let current = this.navItems[0].id;
    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el && el.offsetTop <= scrollPos) {
        current = item.id;
      }
    }
    this.activeSection.set(current);
  }
}
