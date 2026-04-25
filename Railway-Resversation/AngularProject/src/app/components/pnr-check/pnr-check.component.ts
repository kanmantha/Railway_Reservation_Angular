import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RailwayService, ReservationResult } from '../../services/railway.service';

@Component({
  selector: 'app-pnr-check',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pnr-container">
      <h2>Check PNR Status</h2>
      <div class="search-box">
        <input type="text" [(ngModel)]="pnr" placeholder="Enter PNR Number" 
               pattern="PNR[0-9]+" (keyup.enter)="checkPNR()">
        <button (click)="checkPNR()">Check Status</button>
      </div>
      
      @if (reservation) {
        <div class="ticket">
          <div class="ticket-header">
            <span class="pnr">PNR: {{ reservation.pnr }}</span>
            <span class="status" [class.confirmed]="reservation.status === 'Confirmed'">
              {{ reservation.status }}
            </span>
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
      }
      
      @if (error) {
        <p class="error">{{ error }}</p>
      }
      
      <button class="back" (click)="goHome()">Back to Home</button>
    </div>
  `,
  styles: [`
    .pnr-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
    }
    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }
    .search-box {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    input {
      flex: 1;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    button {
      padding: 0.75rem 1.5rem;
      background: #4a90d9;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    .ticket {
      background: white;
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
    .status.confirmed {
      background: #28a745;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }
    .ticket-body {
      padding: 1.5rem;
    }
    h3 { margin: 0 0 0.5rem; }
    p { margin: 0.3rem 0; color: #666; }
    .fare {
      font-size: 1.25rem;
      font-weight: bold;
      color: #28a745;
    }
    .error {
      color: #dc3545;
      text-align: center;
      margin-bottom: 1rem;
    }
    .back {
      display: block;
      width: 100%;
      padding: 0.75rem;
      background: #6c757d;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
  `]
})
export class PnrCheckComponent implements OnInit {
  private railwayService = inject(RailwayService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  
  pnr = '';
  reservation: ReservationResult | null = null;
  error = '';
  
  ngOnInit() {
    const pnrParam = this.route.snapshot.paramMap.get('pnr');
    if (pnrParam) {
      this.pnr = pnrParam;
      this.checkPNR();
    }
  }
  
  checkPNR() {
    if (!this.pnr) return;
    this.error = '';
    this.railwayService.getReservation(this.pnr).subscribe({
      next: (data) => this.reservation = data,
      error: () => {
        this.error = 'PNR not found';
        this.reservation = null;
      }
    });
  }
  
  goHome() {
    this.router.navigate(['/']);
  }
}