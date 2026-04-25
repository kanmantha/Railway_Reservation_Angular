import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RailwayService, ReservationResult } from '../../services/railway.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bookings-container">
      <h2>My Bookings</h2>
      
      @if (bookings.length > 0) {
        <div class="bookings-list">
          @for (booking of bookings; track booking.pnr) {
            <div class="booking-card">
              <div class="booking-header">
                <span class="pnr">PNR: {{ booking.pnr }}</span>
                <span class="status" [class.confirmed]="booking.status === 'Confirmed'">{{ booking.status }}</span>
              </div>
              <div class="booking-body">
                <p><strong>Train:</strong> {{ booking.trainNumber }} - {{ booking.trainName }}</p>
                <p><strong>Route:</strong> {{ booking.sourceStation }} → {{ booking.destinationStation }}</p>
                <p><strong>Date:</strong> {{ booking.travelDate | date:'fullDate' }}</p>
                <p><strong>Passenger:</strong> {{ booking.passengerName }}</p>
                <p><strong>Seat:</strong> {{ booking.seatNumber }}</p>
                <p class="fare">₹{{ booking.totalFare }}</p>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="no-bookings">
          <p>No bookings found.</p>
          <button (click)="goHome()">Book a Ticket</button>
        </div>
      }
      
      <button class="back" (click)="goHome()">Back to Home</button>
    </div>
  `,
  styles: [`
    .bookings-container {
      max-width: 800px;
      margin: 2rem auto;
      padding: 2rem;
    }
    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 1.5rem;
    }
    .bookings-list {
      display: grid;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .booking-card {
      background: white;
      border: 2px solid #4a90d9;
      border-radius: 8px;
      overflow: hidden;
    }
    .booking-header {
      background: #4a90d9;
      color: white;
      padding: 1rem;
      display: flex;
      justify-content: space-between;
    }
    .status.confirmed {
      background: #28a745;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.875rem;
    }
    .booking-body {
      padding: 1rem;
    }
    .booking-body p {
      margin: 0.5rem 0;
      color: #333;
    }
    .fare {
      font-size: 1.25rem;
      font-weight: bold;
      color: #28a745;
    }
    .no-bookings {
      text-align: center;
      padding: 3rem;
    }
    .no-bookings p {
      margin-bottom: 1rem;
      color: #666;
    }
    button {
      padding: 0.75rem 1.5rem;
      background: #4a90d9;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .back {
      display: block;
      width: 100%;
      padding: 0.75rem;
      background: #6c757d;
    }
  `]
})
export class BookingsComponent implements OnInit {
  private railwayService = inject(RailwayService);
  private router = inject(Router);
  
  bookings: ReservationResult[] = [];
  
  ngOnInit() {
    this.railwayService.getBookings().subscribe({
      next: (data) => this.bookings = data,
      error: () => console.error('Failed to load bookings')
    });
  }
  
  goHome() {
    this.router.navigate(['/']);
  }
}