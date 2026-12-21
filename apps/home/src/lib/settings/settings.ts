import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'lib-settings',
  imports: [RouterLink],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  protected readonly activeTab = signal<'profile' | 'payment'>('profile');

  protected selectTab(tab: 'profile' | 'payment'): void {
    this.activeTab.set(tab);
  }
}
