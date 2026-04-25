import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-trains',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Manage Trains</h1>
        <button class="btn-add" (click)="showAddForm = !showAddForm">
          {{ showAddForm ? 'Cancel' : '+ Add Train' }}
        </button>
      </div>

      @if (showAddForm) {
        <div class="form-card">
          <h3>{{ editingTrain ? 'Edit Train' : 'Add New Train' }}</h3>
          <form (ngSubmit)="saveTrain()">
            <div class="form-row">
              <div class="form-group">
                <label>Train Number</label>
                <input type="text" [(ngModel)]="form.trainNumber" name="trainNumber" required>
              </div>
              <div class="form-group">
                <label>Train Name</label>
                <input type="text" [(ngModel)]="form.trainName" name="trainName" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>From Station</label>
                <select [(ngModel)]="form.sourceStation" name="sourceStation" required>
                  <option value="">Select</option>
                  <option *ngFor="let s of stations" [value]="s">{{ s }}</option>
                </select>
              </div>
              <div class="form-group">
                <label>To Station</label>
                <select [(ngModel)]="form.destinationStation" name="destinationStation" required>
                  <option value="">Select</option>
                  <option *ngFor="let s of stations" [value]="s">{{ s }}</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Departure Time</label>
                <input type="time" [(ngModel)]="form.departureTime" name="departureTime" required>
              </div>
              <div class="form-group">
                <label>Arrival Time</label>
                <input type="time" [(ngModel)]="form.arrivalTime" name="arrivalTime" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Fare (₹)</label>
                <input type="number" [(ngModel)]="form.fare" name="fare" required>
              </div>
              <div class="form-group">
                <label>Total Seats</label>
                <input type="number" [(ngModel)]="form.totalSeats" name="totalSeats" required>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn-save">Save Train</button>
            </div>
          </form>
        </div>
      }

      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Train No.</th>
              <th>Train Name</th>
              <th>Route</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Fare</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (train of trains; track train.trainId) {
              <tr>
                <td>{{ train.trainNumber }}</td>
                <td>{{ train.trainName }}</td>
                <td>{{ train.sourceStation }} → {{ train.destinationStation }}</td>
                <td>{{ train.departureTime }}</td>
                <td>{{ train.arrivalTime }}</td>
                <td>₹{{ train.fare }}</td>
                <td>{{ train.availableSeats }}/{{ train.totalSeats }}</td>
                <td>
                  <span class="status-badge" [class.active]="train.availableSeats > 0">
                    {{ train.availableSeats > 0 ? 'Active' : 'Full' }}
                  </span>
                </td>
                <td>
                  <button class="btn-edit" (click)="editTrain(train)">Edit</button>
                  <button class="btn-delete" (click)="deleteTrain(train.trainId)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    h1 { color: #333; }
    .btn-add { background: #28a745; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 6px; cursor: pointer; }
    .form-card, .table-card { background: white; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 2rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #333; }
    input, select { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
    .form-actions { text-align: right; }
    .btn-save { background: #1e3c72; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .data-table th { background: #f8f9fa; font-weight: 600; color: #555; }
    .status-badge { padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem; background: #ffc107; color: #333; }
    .status-badge.active { background: #28a745; color: white; }
    .btn-edit, .btn-delete { padding: 0.4rem 0.8rem; margin-right: 0.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-edit { background: #17a2b8; color: white; }
    .btn-delete { background: #dc3545; color: white; }
  `]
})
export class ManageTrainsComponent {
  stations = ['Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Hyderabad', 'Bangalore', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];
  
  trains = [
    { trainId: 1, trainNumber: '12001', trainName: 'Rajdhani Express', sourceStation: 'Delhi', destinationStation: 'Mumbai', departureTime: '08:00', arrivalTime: '17:30', fare: 1500, totalSeats: 500, availableSeats: 234 },
    { trainId: 2, trainNumber: '12002', trainName: 'Shatabdi Express', sourceStation: 'Delhi', destinationStation: 'Bangalore', departureTime: '06:00', arrivalTime: '14:30', fare: 1800, totalSeats: 400, availableSeats: 156 },
    { trainId: 3, trainNumber: '12003', trainName: 'Duronto Express', sourceStation: 'Kolkata', destinationStation: 'Chennai', departureTime: '10:00', arrivalTime: '22:00', fare: 1200, totalSeats: 450, availableSeats: 0 },
    { trainId: 4, trainNumber: '12004', trainName: 'Garib Rath', sourceStation: 'Mumbai', destinationStation: 'Ahmedabad', departureTime: '15:00', arrivalTime: '20:00', fare: 600, totalSeats: 600, availableSeats: 423 },
  ];

  showAddForm = false;
  editingTrain: any = null;

  form = {
    trainNumber: '',
    trainName: '',
    sourceStation: '',
    destinationStation: '',
    departureTime: '',
    arrivalTime: '',
    fare: 0,
    totalSeats: 500
  };

  saveTrain() {
    if (this.editingTrain) {
      const index = this.trains.findIndex(t => t.trainId === this.editingTrain.trainId);
      if (index >= 0) {
        this.trains[index] = { ...this.form, trainId: this.editingTrain.trainId, availableSeats: this.editingTrain.availableSeats };
      }
    } else {
      this.trains.push({ ...this.form, trainId: Date.now(), availableSeats: this.form.totalSeats });
    }
    this.resetForm();
  }

  editTrain(train: any) {
    this.editingTrain = train;
    this.form = { ...train };
    this.showAddForm = true;
  }

  deleteTrain(id: number) {
    if (confirm('Are you sure you want to delete this train?')) {
      this.trains = this.trains.filter(t => t.trainId !== id);
    }
  }

  resetForm() {
    this.showAddForm = false;
    this.editingTrain = null;
    this.form = {
      trainNumber: '',
      trainName: '',
      sourceStation: '',
      destinationStation: '',
      departureTime: '',
      arrivalTime: '',
      fare: 0,
      totalSeats: 500
    };
  }
}