import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './core/services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header
      style="padding: 12px; background: #ece8ff; display:flex; justify-content:space-between; align-items:center;"
    >
      <h2 style="margin:0; cursor:pointer" routerLink="/">🏠 Houses App</h2>
      <nav>
        <a routerLink="/houses">Houses</a>
        |
        @if (!auth.isLoggedIn()) {
          <a routerLink="/login">Login</a>
        } @else {
          <a (click)="logout()" style="cursor:pointer;">Logout</a>
        }
      </nav>
    </header>

    <router-outlet></router-outlet>
  `
})
export class App {
  auth = inject(AuthService);

  logout() {
    this.auth.logout();
    // optional: force reload houses page
    // location.href = '/houses';
  }
}
