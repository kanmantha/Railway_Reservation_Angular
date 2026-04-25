import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RailwayService, ReservationResult } from '../../services/railway.service';

@Component({
  selector: 'app-ticket-confirmation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="confirmation-container">
      @if (reservation) {
        <div class="success-icon">✓</div>
        <h2>Booking Confirmed!</h2>
        <div class="ticket">
          <div class="ticket-header">
            <span class="pnr">PNR: {{ reservation.pnr }}</span>
            <span class="status">{{ reservation.status }}</span>
          </div>
          <div class="ticket-body">
            <div class="train-details">
              <h3>{{ reservation.trainNumber }} - {{ reservation.trainName }}</h3>
              <p>{{ reservation.sourceStation }} → {{ reservation.destinationStation }}</p>
              <p><strong>Travel Date:</strong> {{ reservation.travelDate | date:'fullDate' }}</p>
              <p><strong>Departure:</strong> {{ reservation.departureTime }}</p>
            </div>
            <div class="passenger-details">
              <p><strong>Passenger:</strong> {{ reservation.passengerName }}</p>
              <p><strong>Seat No:</strong> {{ reservation.seatNumber }}</p>
              <p class="fare">Total Fare: ₹{{ reservation.totalFare }}</p>
            </div>
          </div>
        </div>
        <div class="buttons">
          <button class="home" (click)="goHome()">Book Another</button>
          <button class="check" (click)="checkPNR()">Check PNR</button>
        </div>
      } @else {
        <div class="no-ticket">
          <h2>No Booking Found</h2>
          <button class="home" (click)="goHome()">Go Home</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .confirmation-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
      text-align: center;
    }
    .success-icon {
      width: 80px;
      height: 80px;
      background: #28a745;
      color: white;
      font-size: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
    }
    h2 {
      color: #333;
      margin-bottom: 2rem;
    }
    .ticket {
      background: #fff;
      border: 2px solid #4a90d9;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 2rem;
    }
    .ticket-header {
      background: #4a90d9;
      color: white;
      padding: 1rem;
      display: flex;
      justify-content: space-between;
    }
    .pnr {
      font-weight: bold;
    }
    .ticket-body {
      padding: 1.5rem;
    }
    .train-details, .passenger-details {
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px dashed #ddd;
    }
    h3 {
      margin: 0 0 0.5rem;
      color: #333;
    }
    p {
      margin: 0.3rem 0;
      color: #666;
    }
    .fare {
      font-size: 1.25rem;
      font-weight: bold;
      color: #28a745;
    }
    .buttons {
      display: flex;
      gap: 1rem;
    }
    button {
      flex: 1;
      padding: 0.75rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    .home {
      background: #4a90d9;
      color: white;
    }
    .check {
      background: #28a745;
      color: white;
    }
  `]
})
export class TicketConfirmationComponent implements OnInit {
  private router = inject(Router);
  reservation: ReservationResult | null = null;
  
  ngOnInit() {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { reservation?: ReservationResult };
    this.reservation = state?.reservation || null;
  }
  
  goHome() {
    this.router.navigate(['/']);
  }
  
  checkPNR() {
    if (this.reservation) {
      this.router.navigate(['/pnr', this.reservation.pnr]);
    }
  }
}