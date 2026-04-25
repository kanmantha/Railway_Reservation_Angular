import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-passengers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Manage Passengers</h1>
        <button class="btn-add" (click)="showAddForm = !showAddForm">
          {{ showAddForm ? 'Cancel' : '+ Add Passenger' }}
        </button>
      </div>

      @if (showAddForm) {
        <div class="form-card">
          <h3>{{ editingPassenger ? 'Edit Passenger' : 'Register New Passenger' }}</h3>
          <form (ngSubmit)="savePassenger()">
            <div class="form-row">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" [(ngModel)]="form.name" name="name" required>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" [(ngModel)]="form.email" name="email" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" [(ngModel)]="form.phone" name="phone" required>
              </div>
              <div class="form-group">
                <label>Date of Birth</label>
                <input type="date" [(ngModel)]="form.dob" name="dob" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Gender</label>
                <select [(ngModel)]="form.gender" name="gender" required>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="form-group">
                <label>Aadhar Number</label>
                <input type="text" [(ngModel)]="form.aadhar" name="aadhar" maxlength="12" required>
              </div>
            </div>
            <div class="form-group">
              <label>Address</label>
              <input type="text" [(ngModel)]="form.address" name="address">
            </div>
            <div class="form-actions">
              <button type="submit" class="btn-save">Save Passenger</button>
            </div>
          </form>
        </div>
      }

      <div class="filters">
        <input type="text" [(ngModel)]="searchTerm" placeholder="Search passengers..." class="search-input">
      </div>

      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Aadhar</th>
              <th>Bookings</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (p of filteredPassengers; track p.id) {
              <tr>
                <td>{{ p.id }}</td>
                <td>{{ p.name }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.phone }}</td>
                <td>{{ p.gender }}</td>
                <td>{{ p.aadhar }}</td>
                <td>{{ p.bookings }}</td>
                <td>
                  <button class="btn-edit" (click)="editPassenger(p)">Edit</button>
                  <button class="btn-delete" (click)="deletePassenger(p.id)">Delete</button>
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
    .form-card, .table-card, .filters { background: white; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 2rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #333; }
    input, select { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
    .form-actions { text-align: right; }
    .btn-save { background: #1e3c72; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .search-input { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
    .filters { margin-bottom: 1rem; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .data-table th { background: #f8f9fa; font-weight: 600; color: #555; }
    .btn-edit, .btn-delete { padding: 0.4rem 0.8rem; margin-right: 0.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-edit { background: #17a2b8; color: white; }
    .btn-delete { background: #dc3545; color: white; }
  `]
})
export class ManagePassengersComponent {
  passengers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '9876543210', dob: '1990-05-15', gender: 'Male', aadhar: '123456789012', address: 'Delhi', bookings: 5 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '9876543211', dob: '1985-08-20', gender: 'Female', aadhar: '123456789013', address: 'Mumbai', bookings: 3 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '9876543212', dob: '1992-03-10', gender: 'Male', aadhar: '123456789014', address: 'Bangalore', bookings: 8 },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', phone: '9876543213', dob: '1988-12-25', gender: 'Female', aadhar: '123456789015', address: 'Chennai', bookings: 2 },
    { id: 5, name: 'David Brown', email: 'david@example.com', phone: '9876543214', dob: '1995-07-08', gender: 'Male', aadhar: '123456789016', address: 'Kolkata', bookings: 12 },
  ];

  showAddForm = false;
  editingPassenger: any = null;
  searchTerm = '';

  form = {
    name: '', email: '', phone: '', dob: '', gender: '', aadhar: '', address: ''
  };

  get filteredPassengers() {
    if (!this.searchTerm) return this.passengers;
    const term = this.searchTerm.toLowerCase();
    return this.passengers.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.email.toLowerCase().includes(term) ||
      p.phone.includes(term)
    );
  }

  savePassenger() {
    if (this.editingPassenger) {
      const index = this.passengers.findIndex(p => p.id === this.editingPassenger.id);
      if (index >= 0) {
        this.passengers[index] = { ...this.form, id: this.editingPassenger.id, bookings: this.editingPassenger.bookings };
      }
    } else {
      this.passengers.push({ ...this.form, id: Date.now(), bookings: 0 });
    }
    this.resetForm();
  }

  editPassenger(p: any) {
    this.editingPassenger = p;
    this.form = { ...p };
    this.showAddForm = true;
  }

  deletePassenger(id: number) {
    if (confirm('Are you sure you want to delete this passenger?')) {
      this.passengers = this.passengers.filter(p => p.id !== id);
    }
  }

  resetForm() {
    this.showAddForm = false;
    this.editingPassenger = null;
    this.form = { name: '', email: '', phone: '', dob: '', gender: '', aadhar: '', address: '' };
  }
}