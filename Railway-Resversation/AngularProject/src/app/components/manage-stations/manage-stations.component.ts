import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-stations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Manage Stations</h1>
        <button class="btn-add" (click)="showAddForm = !showAddForm">
          {{ showAddForm ? 'Cancel' : '+ Add Station' }}
        </button>
      </div>

      @if (showAddForm) {
        <div class="form-card">
          <h3>{{ editingStation ? 'Edit Station' : 'Add New Station' }}</h3>
          <form (ngSubmit)="saveStation()">
            <div class="form-row">
              <div class="form-group">
                <label>Station Code</label>
                <input type="text" [(ngModel)]="form.code" name="code" maxlength="3" placeholder="e.g. NDLS" required>
              </div>
              <div class="form-group">
                <label>Station Name</label>
                <input type="text" [(ngModel)]="form.name" name="name" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>City</label>
                <input type="text" [(ngModel)]="form.city" name="city" required>
              </div>
              <div class="form-group">
                <label>State</label>
                <input type="text" [(ngModel)]="form.state" name="state" required>
              </div>
            </div>
            <div class="form-group">
              <label>Zone</label>
              <select [(ngModel)]="form.zone" name="zone" required>
                <option value="">Select Zone</option>
                <option value="Northern">Northern Railway</option>
                <option value="Southern">Southern Railway</option>
                <option value="Eastern">Eastern Railway</option>
                <option value="Western">Western Railway</option>
                <option value="Central">Central Railway</option>
                <option value="South Central">South Central Railway</option>
                <option value="North East">North East Frontier</option>
              </select>
            </div>
            <div class="form-group">
              <label>Address</label>
              <input type="text" [(ngModel)]="form.address" name="address">
            </div>
            <div class="form-actions">
              <button type="submit" class="btn-save">Save Station</button>
            </div>
          </form>
        </div>
      }

      <div class="stats-row">
        <div class="stat-box">
          <div class="stat-value">{{ stations.length }}</div>
          <div class="stat-label">Total Stations</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">{{ uniqueCities }}</div>
          <div class="stat-label">Cities Covered</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">{{ uniqueZones }}</div>
          <div class="stat-label">Railway Zones</div>
        </div>
      </div>

      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Station Name</th>
              <th>City</th>
              <th>State</th>
              <th>Zone</th>
              <th>Platforms</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (s of stations; track s.code) {
              <tr>
                <td><strong>{{ s.code }}</strong></td>
                <td>{{ s.name }}</td>
                <td>{{ s.city }}</td>
                <td>{{ s.state }}</td>
                <td>{{ s.zone }}</td>
                <td>{{ s.platforms }}</td>
                <td>
                  <button class="btn-edit" (click)="editStation(s)">Edit</button>
                  <button class="btn-delete" (click)="deleteStation(s.code)">Delete</button>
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
    .form-card, .table-card, .stats-row { background: white; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 2rem; }
    .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .stat-box { text-align: center; padding: 1rem; background: #f8f9fa; border-radius: 8px; }
    .stat-value { font-size: 2rem; font-weight: bold; color: #1e3c72; }
    .stat-label { color: #666; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #333; }
    input, select { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
    .form-actions { text-align: right; }
    .btn-save { background: #1e3c72; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .data-table th { background: #f8f9fa; font-weight: 600; color: #555; }
    .btn-edit, .btn-delete { padding: 0.4rem 0.8rem; margin-right: 0.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-edit { background: #17a2b8; color: white; }
    .btn-delete { background: #dc3545; color: white; }
  `]
})
export class ManageStationsComponent {
  stations = [
    { code: 'NDLS', name: 'New Delhi Railway Station', city: 'New Delhi', state: 'Delhi', zone: 'Northern', address: 'Connaught Place', platforms: 16 },
    { code: 'BCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', zone: 'Western', address: 'Near CST', platforms: 13 },
    { code: 'MAS', name: 'Chennai Central', city: 'Chennai', state: 'Tamil Nadu', zone: 'Southern', address: 'Park Town', platforms: 17 },
    { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', state: 'West Bengal', zone: 'Eastern', address: 'Howrah', platforms: 23 },
    { code: 'SBC', name: 'Bangalore City', city: 'Bangalore', state: 'Karnataka', zone: 'South Western', address: 'M.G. Road', platforms: 10 },
    { code: 'HYB', name: 'Hyderabad Deccan', city: 'Hyderabad', state: 'Telangana', zone: 'South Central', address: 'Abids', platforms: 7 },
    { code: 'PUNE', name: 'Pune Junction', city: 'Pune', state: 'Maharashtra', zone: 'Central', address: 'Bund Garden', platforms: 5 },
    { code: 'JP', name: 'Jaipur Junction', city: 'Jaipur', state: 'Rajasthan', zone: 'Western', address: 'MI Road', platforms: 8 },
  ];

  showAddForm = false;
  editingStation: any = null;

  form = {
    code: '', name: '', city: '', state: '', zone: '', address: '', platforms: 5
  };

  get uniqueCities(): number {
    return new Set(this.stations.map(s => s.city)).size;
  }

  get uniqueZones(): number {
    return new Set(this.stations.map(s => s.zone)).size;
  }

  saveStation() {
    if (this.editingStation) {
      const index = this.stations.findIndex(s => s.code === this.editingStation.code);
      if (index >= 0) {
        this.stations[index] = { ...this.form };
      }
    } else {
      this.stations.push({ ...this.form });
    }
    this.resetForm();
  }

  editStation(s: any) {
    this.editingStation = s;
    this.form = { ...s };
    this.showAddForm = true;
  }

  deleteStation(code: string) {
    if (confirm('Are you sure you want to delete this station?')) {
      this.stations = this.stations.filter(s => s.code !== code);
    }
  }

  resetForm() {
    this.showAddForm = false;
    this.editingStation = null;
    this.form = { code: '', name: '', city: '', state: '', zone: '', address: '', platforms: 5 };
  }
}