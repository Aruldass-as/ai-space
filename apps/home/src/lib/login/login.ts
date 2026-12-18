import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'lib-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly router = inject(Router);

  onSubmit(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const username = String(new FormData(form).get('username') ?? '')
      .trim()
      .toLowerCase();
    const destination =
      username === 'admin' ? '/admin-permissions' : '/main-workspace';
    void this.router.navigate([destination]);
  }
}
