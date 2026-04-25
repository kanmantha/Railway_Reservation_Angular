import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="home-container">
      <h1>Railway Reservation System</h1>
      <div class="actions">
        <div class="action-card" (click)="searchTrains()">
          <div class="icon">🚂</div>
          <h3>Book Ticket</h3>
          <p>Search and book train tickets</p>
        </div>
        <div class="action-card" (click)="checkPNR()">
          <div class="icon">🎫</div>
          <h3>Check PNR</h3>
          <p>Check your booking status</p>
        </div>
        <div class="action-card" (click)="myBookings()">
          <div class="icon">📋</div>
          <h3>My Bookings</h3>
          <p>View all your bookings</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 800px;
      margin: 3rem auto;
      padding: 2rem;
      text-align: center;
    }
    h1 {
      color: #333;
      margin-bottom: 3rem;
    }
    .actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }
    .action-card {
      padding: 3rem 2rem;
      background: white;
      border: 2px solid #e0e0e0;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s;
    }
    .action-card:hover {
      border-color: #4a90d9;
      box-shadow: 0 4px 12px rgba(74, 144, 217, 0.2);
    }
    .icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }
    p {
      color: #666;
    }
  `]
})
export class HomeComponent {
  constructor(private router: Router) {}
  
  searchTrains() {
    this.router.navigate(['/search']);
  }
  
  checkPNR() {
    this.router.navigate(['/pnr']);
  }
  
  myBookings() {
    this.router.navigate(['/bookings']);
  }
}