import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RailwayService, Train, Passenger, ReservationRequest, ReservationResult } from '../../services/railway.service';

@Component({
  selector: 'app-book-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="book-container">
      @if (train) {
        <h2>Book Ticket</h2>
        <div class="train-info">
          <p><strong>Train:</strong> {{ train.trainNumber }} - {{ train.trainName }}</p>
          <p><strong>Route:</strong> {{ train.sourceStation }} → {{ train.destinationStation }}</p>
          <p><strong>Date:</strong> {{ train.date | date:'fullDate' }}</p>
          <p><strong>Departure:</strong> {{ train.departureTime }}</p>
          <p><strong>Fare:</strong> ₹{{ train.fare }}</p>
        </div>
        
        <form (ngSubmit)="onSubmit()">
          <h3>Passenger Details</h3>
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="passenger.name" name="name" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Gender</label>
              <select [(ngModel)]="passenger.gender" name="gender" required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Age</label>
              <input type="number" [(ngModel)]="passenger.age" name="age" min="1" max="120" required>
            </div>
          </div>
          <div class="form-group">
            <label>Aadhar Number</label>
            <input type="text" [(ngModel)]="passenger.aadharNumber" name="aadhar" 
                   pattern="[0-9]{12}" placeholder="12-digit Aadhar" required>
          </div>
          <div class="buttons">
            <button type="button" class="cancel" (click)="goBack()">Cancel</button>
            <button type="submit" [disabled]="!isFormValid()">Confirm Booking</button>
          </div>
        </form>
      } @else {
        <p>Loading...</p>
      }
    </div>
  `,
  styles: [`
    .book-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
    }
    h2 {
      text-align: center;
      color: #333;
    }
    .train-info {
      background: #f5f5f5;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .train-info p {
      margin: 0.5rem 0;
    }
    h3 {
      color: #333;
      margin-bottom: 1rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    input, select {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    .buttons {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }
    button {
      flex: 1;
      padding: 0.75rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    button[type="submit"] {
      background: #28a745;
      color: white;
    }
    button[type="submit"]:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .cancel {
      background: #dc3545;
      color: white;
    }
  `]
})
export class BookTicketComponent implements OnInit {
  private railwayService = inject(RailwayService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  
  train: Train | null = null;
  passenger: Passenger = { name: '', gender: '', age: 0, aadharNumber: '' };
  
  ngOnInit() {
    const trainId = this.route.snapshot.paramMap.get('id');
    if (trainId) {
      this.railwayService.getTrain(+trainId).subscribe({
        next: (data) => this.train = data,
        error: () => this.router.navigate(['/'])
      });
    }
  }
  
  isFormValid(): boolean {
    return !!(this.passenger.name && this.passenger.gender && 
             this.passenger.age > 0 && this.passenger.aadharNumber.length === 12);
  }
  
  onSubmit() {
    if (!this.isFormValid() || !this.train) return;
    
    const reservation: ReservationRequest = {
      trainId: this.train.trainId,
      passenger: this.passenger
    };
    
    this.railwayService.bookTicket(reservation).subscribe({
      next: (result) => this.router.navigate(['/confirmation'], { state: { reservation: result } }),
      error: () => alert('Booking failed')
    });
  }
  
  goBack() {
    this.router.navigate(['/']);
  }
}