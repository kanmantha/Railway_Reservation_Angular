import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <nav class="navbar">
        <div class="nav-brand">Railway Admin</div>
        <div class="nav-user">
          <span>Welcome, {{ username }}</span>
          <button (click)="logout()">Logout</button>
        </div>
      </nav>
      
      <div class="content">
        <h1>Dashboard</h1>
        
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">{{ stats.totalBookings }}</div>
            <div class="stat-label">Total Bookings</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ stats.todayBookings }}</div>
            <div class="stat-label">Today's Bookings</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ stats.totalRevenue }}</div>
            <div class="stat-label">Revenue (₹)</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ stats.activeTrains }}</div>
            <div class="stat-label">Active Trains</div>
          </div>
        </div>

        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <div class="action-card" routerLink="/search">
            <div class="action-icon">🔍</div>
            <div class="action-title">Search Trains</div>
            <div class="action-desc">Search and manage trains</div>
          </div>
          <div class="action-card" routerLink="/bookings">
            <div class="action-icon">📋</div>
            <div class="action-title">All Bookings</div>
            <div class="action-desc">View all bookings</div>
          </div>
          <div class="action-card" routerLink="/pnr">
            <div class="action-icon">🎫</div>
            <div class="action-title">Check PNR</div>
            <div class="action-desc">Check booking status</div>
          </div>
          <div class="action-card" routerLink="/manage-trains">
            <div class="action-icon">🚂</div>
            <div class="action-title">Manage Trains</div>
            <div class="action-desc">Add/edit train routes</div>
          </div>
          <div class="action-card" routerLink="/manage-passengers">
            <div class="action-icon">👥</div>
            <div class="action-title">Manage Passengers</div>
            <div class="action-desc">View passenger details</div>
          </div>
          <div class="action-card" routerLink="/manage-stations">
            <div class="action-icon">🏢</div>
            <div class="action-title">Manage Stations</div>
            <div class="action-desc">Add/edit stations</div>
          </div>
          <div class="action-card" routerLink="/manage-schedule">
            <div class="action-icon">📅</div>
            <div class="action-title">Manage Schedule</div>
            <div class="action-desc">Train schedule</div>
          </div>
          <div class="action-card" routerLink="/reports">
            <div class="action-icon">📊</div>
            <div class="action-title">Reports</div>
            <div class="action-desc">View booking reports</div>
          </div>
        </div>

        <h2>Recent Bookings</h2>
        <table class="bookings-table">
          <thead>
            <tr>
              <th>PNR</th>
              <th>Passenger</th>
              <th>Train</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let booking of recentBookings">
              <td>{{ booking.pnr }}</td>
              <td>{{ booking.passenger }}</td>
              <td>{{ booking.train }}</td>
              <td>{{ booking.date }}</td>
              <td><span class="status" [class]="booking.status.toLowerCase()">{{ booking.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      background: #f5f7fa;
    }
    .navbar {
      background: #1e3c72;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-brand {
      font-size: 1.3rem;
      font-weight: bold;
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
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    .nav-user button:hover {
      background: rgba(255,255,255,0.3);
    }
    .content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      color: #333;
      margin-bottom: 1.5rem;
    }
    h2 {
      color: #555;
      margin: 2rem 0 1rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      color: #1e3c72;
    }
    .stat-label {
      color: #666;
      margin-top: 0.5rem;
    }
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .action-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .action-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }
    .action-icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }
    .action-title {
      font-weight: 600;
      color: #333;
    }
    .action-desc {
      color: #666;
      font-size: 0.9rem;
      margin-top: 0.3rem;
    }
    .bookings-table {
      width: 100%;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .bookings-table th,
    .bookings-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }
    .bookings-table th {
      background: #f8f9fa;
      font-weight: 600;
      color: #555;
    }
    .status {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.85rem;
    }
    .status.confirmed {
      background: #d4edda;
      color: #155724;
    }
    .status.pending {
      background: #fff3cd;
      color: #856404;
    }
    .status.cancelled {
      background: #f8d7da;
      color: #721c24;
    }
  `]
})
export class DashboardComponent implements OnInit {
  username = '';
  
  stats = {
    totalBookings: 1247,
    todayBookings: 45,
    totalRevenue: 2847500,
    activeTrains: 28
  };

  recentBookings = [
    { pnr: 'PNR123456', passenger: 'John Doe', train: 'Rajdhani Express', date: '2026-04-25', status: 'Confirmed' },
    { pnr: 'PNR123457', passenger: 'Jane Smith', train: 'Shatabdi Express', date: '2026-04-25', status: 'Pending' },
    { pnr: 'PNR123458', passenger: 'Mike Johnson', train: 'Duronto Express', date: '2026-04-24', status: 'Confirmed' },
    { pnr: 'PNR123459', passenger: 'Sarah Williams', train: 'Garib Rath', date: '2026-04-24', status: 'Cancelled' },
    { pnr: 'PNR123460', passenger: 'David Brown', train: 'Jan Shatabdi', date: '2026-04-23', status: 'Confirmed' }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.username = this.authService.getUsername();
  }

  logout() {
    this.authService.logout();
  }
}