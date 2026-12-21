import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'lib-signup',
  imports: [RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private readonly router = inject(Router);

  onSubmit(event: Event): void {
    event.preventDefault();
    void this.router.navigate(['/main-workspace']);
  }
}
