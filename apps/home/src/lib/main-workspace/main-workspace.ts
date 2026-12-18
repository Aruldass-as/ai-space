import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'lib-main-workspace',
  imports: [RouterLink],
  templateUrl: './main-workspace.html',
  styleUrl: './main-workspace.css',
})
export class MainWorkspace {
  protected readonly profileMenuOpen = signal(false);

  protected toggleProfileMenu(event: Event): void {
    event.stopPropagation();
    this.profileMenuOpen.update((open) => !open);
  }

}
