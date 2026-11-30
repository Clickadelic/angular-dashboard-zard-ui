import { Component, HostListener, signal } from '@angular/core';
import { ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideSend,
  lucideCalendar,
  lucideHouse,
  lucideGauge,
  lucideInbox,
  lucideSettings,
  lucideHeartPulse,
  lucideUsers,
  lucideFileText,
} from '@ng-icons/lucide';
import { ZardSidebarImports } from '@/shared/components/sidebar/sidebar.imports';
import { Breadcrumbs } from './breadcrumbs/breadcrumbs';
import { DarkModeToggleComponent } from './darkmode-toggle/darkmode-toggle';
import { CommandPaletteDialog } from '@/features/command-palette-dialog/command-palette-dialog';
import { UserDropdown } from './user-dropdown/user-dropdown';
import { BackgroundImage } from '@/shared/components/background-image/background-image';
import { ZardCommandComponent, ZardCommandImports } from '@/shared/components/command';

/**
 * @return The dashboard layout component.
 */
@Component({
  selector: 'app-dashboard-layout',
  imports: [
    NgIcon,
    RouterOutlet,
    RouterLink,
    Breadcrumbs,
    DarkModeToggleComponent,
    UserDropdown,
    BackgroundImage,
    ZardSidebarImports,
    CommandPaletteDialog,
    ZardCommandImports,
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [
    provideIcons({
      lucideSend,
      lucideCalendar,
      lucideHouse,
      lucideGauge,
      lucideInbox,
      lucideSettings,
      lucideHeartPulse,
      lucideUsers,
      lucideFileText,
    }),
  ],
})
export class DashboardLayout {
  readonly isSearchOpen = signal(false);

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();

      if (!event.repeat) {
        this.isSearchOpen.update((value) => !value);
      }
    }

    if (event.key === 'Escape') {
      this.isSearchOpen.set(false);
    }
  }

  closeSearch(): void {
    this.isSearchOpen.set(false);
  }

  updateField(event: KeyboardEvent): void {
    if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault(); // Verhindert den Fokus auf die Chrome-Omnibar
      this.isSearchOpen.set(true);
    }

    console.log('The user pressed ' + event.key + ' in the text field.');
  }
}
