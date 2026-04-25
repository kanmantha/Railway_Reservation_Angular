import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="app-container">
      <nav class="navbar" *ngIf="showNav()">
        <div class="nav-brand">
          <span class="logo">🚂</span>
          <a routerLink="/dashboard">Railway Reservation</a>
        </div>
        <div class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/search" routerLinkActive="active">Search Trains</a>
          <a routerLink="/bookings" routerLinkActive="active">Bookings</a>
          <a routerLink="/pnr" routerLinkActive="active">Check PNR</a>
          <a routerLink="/manage-trains" routerLinkActive="active">Trains</a>
          <a routerLink="/manage-passengers" routerLinkActive="active">Passengers</a>
          <a routerLink="/manage-stations" routerLinkActive="active">Stations</a>
          <a routerLink="/manage-schedule" routerLinkActive="active">Schedule</a>
          <a routerLink="/reports" routerLinkActive="active">Reports</a>
        </div>
        <div class="nav-user">
          <span>{{ username }}</span>
          <button (click)="logout()">Logout</button>
        </div>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
    }
    .navbar {
      background: #1e3c72;
      color: white;
      padding: 0.75rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.2rem;
      font-weight: bold;
    }
    .nav-brand a {
      color: white;
      text-decoration: none;
    }
    .logo {
      font-size: 1.5rem;
    }
    .nav-links {
      display: flex;
      gap: 1.5rem;
    }
    .nav-links a {
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: white;
      background: rgba(255,255,255,0.15);
    }
    .nav-user {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .nav-user button {
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      padding: 0.4rem 0.8rem;
      border-radius: 4px;
      cursor: pointer;
    }
    .nav-user button:hover {
      background: rgba(255,255,255,0.3);
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'RailwayApp';
  username = '';

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.username = this.authService.getUsername();
  }

  showNav(): boolean {
    return this.authService.isLoggedIn();
  }

  logout() {
    this.authService.logout();
  }
}