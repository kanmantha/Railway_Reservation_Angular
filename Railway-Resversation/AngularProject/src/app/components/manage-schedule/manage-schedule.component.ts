import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Manage Schedule</h1>
        <button class="btn-add" (click)="showAddForm = !showAddForm">
          {{ showAddForm ? 'Cancel' : '+ Add Schedule' }}
        </button>
      </div>

      @if (showAddForm) {
        <div class="form-card">
          <h3>{{ editingSchedule ? 'Edit Schedule' : 'Add New Schedule' }}</h3>
          <form (ngSubmit)="saveSchedule()">
            <div class="form-row">
              <div class="form-group">
                <label>Train</label>
                <select [(ngModel)]="form.trainId" name="trainId" required>
                  <option value="">Select Train</option>
                  @for (t of trains; track t.id) {
                    <option [value]="t.id">{{ t.name }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label>Day of Week</label>
                <select [(ngModel)]="form.dayOfWeek" name="dayOfWeek" required>
                  <option value="">Select Day</option>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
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
                <label>Status</label>
                <select [(ngModel)]="form.status" name="status" required>
                  <option value="Active">Active</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Delayed">Delayed</option>
                </select>
              </div>
              <div class="form-group">
                <label>Delay (minutes)</label>
                <input type="number" [(ngModel)]="form.delayMinutes" name="delayMinutes" min="0">
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn-save">Save Schedule</button>
            </div>
          </form>
        </div>
      }

      <div class="filter-tabs">
        <button [class.active]="filterDay === ''" (click)="filterDay = ''">All</button>
        <button [class.active]="filterDay === 'Monday'" (click)="filterDay = 'Monday'">Monday</button>
        <button [class.active]="filterDay === 'Tuesday'" (click)="filterDay = 'Tuesday'">Tuesday</button>
        <button [class.active]="filterDay === 'Wednesday'" (click)="filterDay = 'Wednesday'">Wednesday</button>
        <button [class.active]="filterDay === 'Thursday'" (click)="filterDay = 'Thursday'">Thursday</button>
        <button [class.active]="filterDay === 'Friday'" (click)="filterDay = 'Friday'">Friday</button>
        <button [class.active]="filterDay === 'Saturday'" (click)="filterDay = 'Saturday'">Saturday</button>
        <button [class.active]="filterDay === 'Sunday'" (click)="filterDay = 'Sunday'">Sunday</button>
      </div>

      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Train</th>
              <th>Day</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (s of filteredSchedules; track s.id) {
              <tr>
                <td>{{ s.trainName }}</td>
                <td>{{ s.dayOfWeek }}</td>
                <td>{{ s.departureTime }}</td>
                <td>{{ s.arrivalTime }}</td>
                <td>{{ s.duration }}</td>
                <td>
                  <span class="status-badge" [class]="s.status.toLowerCase()">{{ s.status }}</span>
                  @if (s.delayMinutes > 0) {
                    <span class="delay">+{{ s.delayMinutes }}min</span>
                  }
                </td>
                <td>
                  <button class="btn-edit" (click)="editSchedule(s)">Edit</button>
                  <button class="btn-delete" (click)="deleteSchedule(s.id)">Delete</button>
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
    .filter-tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
    .filter-tabs button { padding: 0.5rem 1rem; border: 1px solid #ddd; background: white; border-radius: 4px; cursor: pointer; }
    .filter-tabs button.active { background: #1e3c72; color: white; border-color: #1e3c72; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .data-table th { background: #f8f9fa; font-weight: 600; color: #555; }
    .status-badge { padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem; }
    .status-badge.active { background: #28a745; color: white; }
    .status-badge.cancelled { background: #dc3545; color: white; }
    .status-badge.delayed { background: #ffc107; color: #333; }
    .delay { font-size: 0.75rem; color: #dc3545; margin-left: 0.5rem; }
    .btn-edit, .btn-delete { padding: 0.4rem 0.8rem; margin-right: 0.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-edit { background: #17a2b8; color: white; }
    .btn-delete { background: #dc3545; color: white; }
  `]
})
export class ManageScheduleComponent {
  trains = [
    { id: 1, name: 'Rajdhani Express' },
    { id: 2, name: 'Shatabdi Express' },
    { id: 3, name: 'Duronto Express' },
    { id: 4, name: 'Garib Rath' },
  ];

  schedules = [
    { id: 1, trainId: 1, trainName: 'Rajdhani Express', dayOfWeek: 'Monday', departureTime: '08:00', arrivalTime: '17:30', duration: '9h 30m', status: 'Active', delayMinutes: 0 },
    { id: 2, trainId: 1, trainName: 'Rajdhani Express', dayOfWeek: 'Wednesday', departureTime: '08:00', arrivalTime: '17:30', duration: '9h 30m', status: 'Active', delayMinutes: 0 },
    { id: 3, trainId: 1, trainName: 'Rajdhani Express', dayOfWeek: 'Friday', departureTime: '08:00', arrivalTime: '17:30', duration: '9h 30m', status: 'Active', delayMinutes: 0 },
    { id: 4, trainId: 2, trainName: 'Shatabdi Express', dayOfWeek: 'Tuesday', departureTime: '06:00', arrivalTime: '14:30', duration: '8h 30m', status: 'Active', delayMinutes: 15 },
    { id: 5, trainId: 2, trainName: 'Shatabdi Express', dayOfWeek: 'Thursday', departureTime: '06:00', arrivalTime: '14:30', duration: '8h 30m', status: 'Active', delayMinutes: 0 },
    { id: 6, trainId: 2, trainName: 'Shatabdi Express', dayOfWeek: 'Saturday', departureTime: '06:00', arrivalTime: '14:30', duration: '8h 30m', status: 'Delayed', delayMinutes: 45 },
    { id: 7, trainId: 3, trainName: 'Duronto Express', dayOfWeek: 'Monday', departureTime: '10:00', arrivalTime: '22:00', duration: '12h 00m', status: 'Active', delayMinutes: 0 },
    { id: 8, trainId: 3, trainName: 'Duronto Express', dayOfWeek: 'Thursday', departureTime: '10:00', arrivalTime: '22:00', duration: '12h 00m', status: 'Cancelled', delayMinutes: 0 },
    { id: 9, trainId: 4, trainName: 'Garib Rath', dayOfWeek: 'Daily', departureTime: '15:00', arrivalTime: '20:00', duration: '5h 00m', status: 'Active', delayMinutes: 0 },
  ];

  showAddForm = false;
  editingSchedule: any = null;
  filterDay = '';

  form = {
    trainId: 0, dayOfWeek: '', departureTime: '', arrivalTime: '', status: 'Active', delayMinutes: 0
  };

  get filteredSchedules() {
    if (!this.filterDay || this.filterDay === '') return this.schedules;
    return this.schedules.filter(s => s.dayOfWeek === this.filterDay || s.dayOfWeek === 'Daily');
  }

  saveSchedule() {
    const train = this.trains.find(t => t.id === this.form.trainId);
    const newSchedule = {
      ...this.form,
      id: this.editingSchedule ? this.editingSchedule.id : Date.now(),
      trainId: this.form.trainId,
      trainName: train?.name || '',
      duration: '8h 00m'
    };
    
    if (this.editingSchedule) {
      const index = this.schedules.findIndex(s => s.id === this.editingSchedule.id);
      if (index >= 0) this.schedules[index] = newSchedule;
    } else {
      this.schedules.push(newSchedule);
    }
    this.resetForm();
  }

  editSchedule(s: any) {
    this.editingSchedule = s;
    this.form = { ...s };
    this.showAddForm = true;
  }

  deleteSchedule(id: number) {
    if (confirm('Delete this schedule?')) {
      this.schedules = this.schedules.filter(s => s.id !== id);
    }
  }

  resetForm() {
    this.showAddForm = false;
    this.editingSchedule = null;
    this.form = { trainId: 0, dayOfWeek: '', departureTime: '', arrivalTime: '', status: 'Active', delayMinutes: 0 };
  }
}