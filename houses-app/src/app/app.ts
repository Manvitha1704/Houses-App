import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header style="padding: 12px; background: #ece8ff; display:flex; justify-content:space-between;">
      <h2>🏠 Houses App</h2>
      <nav>
        <a routerLink="/">Houses</a> |
        <a routerLink="/login">Login</a>
      </nav>
    </header>

    <router-outlet></router-outlet>
  `
})
export class App {}
