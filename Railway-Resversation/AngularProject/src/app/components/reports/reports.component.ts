import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <h1>Reports & Analytics</h1>
      
      <div class="report-filters">
        <div class="filter-group">
          <label>Report Type</label>
          <select [(ngModel)]="reportType" (change)="onReportChange()">
            <option value="bookings">Booking Report</option>
            <option value="revenue">Revenue Report</option>
            <option value="passengers">Passenger Report</option>
            <option value="trains">Train Performance</option>
          </select>
        </div>
        <div class="filter-group">
          <label>From Date</label>
          <input type="date" [(ngModel)]="fromDate">
        </div>
        <div class="filter-group">
          <label>To Date</label>
          <input type="date" [(ngModel)]="toDate">
        </div>
        <button class="btn-generate" (click)="generateReport()">Generate Report</button>
      </div>

      @if (reportType === 'bookings') {
        <div class="report-section">
          <h2>Booking Summary</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ stats.totalBookings }}</div>
              <div class="stat-label">Total Bookings</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.confirmedBookings }}</div>
              <div class="stat-label">Confirmed</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.pendingBookings }}</div>
              <div class="stat-label">Pending</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.cancelledBookings }}</div>
              <div class="stat-label">Cancelled</div>
            </div>
          </div>
          
          <h3>Recent Booking Trends</h3>
          <div class="chart-placeholder">
            <div class="chart-bar" style="height: 60%">Mon: 45</div>
            <div class="chart-bar" style="height: 80%">Tue: 62</div>
            <div class="chart-bar" style="height: 45%">Wed: 38</div>
            <div class="chart-bar" style="height: 90%">Thu: 75</div>
            <div class="chart-bar" style="height: 70%">Fri: 55</div>
            <div class="chart-bar" style="height: 85%">Sat: 68</div>
            <div class="chart-bar" style="height: 50%">Sun: 42</div>
          </div>
        </div>
      }

      @if (reportType === 'revenue') {
        <div class="report-section">
          <h2>Revenue Summary</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">₹{{ stats.totalRevenue | number }}</div>
              <div class="stat-label">Total Revenue</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">₹{{ stats.monthlyRevenue | number }}</div>
              <div class="stat-label">This Month</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">₹{{ stats.avgBookingValue }}</div>
              <div class="stat-label">Avg. Booking Value</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.growthRate }}%</div>
              <div class="stat-label">Growth Rate</div>
            </div>
          </div>
          
          <h3>Revenue by Train</h3>
          <table class="report-table">
            <thead>
              <tr><th>Train</th><th>Bookings</th><th>Revenue</th><th>% Share</th></tr>
            </thead>
            <tbody>
              <tr><td>Rajdhani Express</td><td>245</td><td>₹3,67,500</td><td>35%</td></tr>
              <tr><td>Shatabdi Express</td><td>189</td><td>₹2,84,000</td><td>27%</td></tr>
              <tr><td>Duronto Express</td><td>156</td><td>₹1,87,200</td><td>18%</td></tr>
              <tr><td>Garib Rath</td><td>312</td><td>₹1,87,200</td><td>20%</td></tr>
            </tbody>
          </table>
        </div>
      }

      @if (reportType === 'passengers') {
        <div class="report-section">
          <h2>Passenger Analytics</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ stats.totalPassengers }}</div>
              <div class="stat-label">Total Passengers</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.newPassengers }}</div>
              <div class="stat-label">New This Month</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.repeatPassengers }}</div>
              <div class="stat-label">Repeat Travelers</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.topRoute }}</div>
              <div class="stat-label">Top Route</div>
            </div>
          </div>
          
          <h3>Top Passengers</h3>
          <table class="report-table">
            <thead>
              <tr><th>Passenger</th><th>Bookings</th><th>Total Spent</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>David Brown</td><td>12</td><td>₹18,500</td><td><span class="badge gold">Gold</span></td></tr>
              <tr><td>John Doe</td><td>8</td><td>₹12,200</td><td><span class="badge silver">Silver</span></td></tr>
              <tr><td>Mike Johnson</td><td>6</td><td>₹9,800</td><td><span class="badge silver">Silver</span></td></tr>
              <tr><td>Sarah Williams</td><td>5</td><td>₹7,500</td><td><span class="badge bronze">Bronze</span></td></tr>
            </tbody>
          </table>
        </div>
      }

      @if (reportType === 'trains') {
        <div class="report-section">
          <h2>Train Performance</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ stats.activeTrains }}</div>
              <div class="stat-label">Active Trains</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.avgOccupancy }}%</div>
              <div class="stat-label">Avg. Occupancy</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.onTimeRate }}%</div>
              <div class="stat-label">On-Time Rate</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.mostBooked }}</div>
              <div class="stat-label">Most Booked</div>
            </div>
          </div>
          
          <h3>Train Utilization</h3>
          <table class="report-table">
            <thead>
              <tr><th>Train</th><th>Utilization</th><th>Rating</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>Rajdhani Express</td><td><div class="progress"><div style="width: 85%"></div></div> 85%</td><td>4.5★</td><td><span class="badge success">Excellent</span></td></tr>
              <tr><td>Shatabdi Express</td><td><div class="progress"><div style="width: 72%"></div></div> 72%</td><td>4.2★</td><td><span class="badge success">Good</span></td></tr>
              <tr><td>Duronto Express</td><td><div class="progress"><div style="width: 65%"></div></div> 65%</td><td>4.0★</td><td><span class="badge warning">Average</span></td></tr>
              <tr><td>Garib Rath</td><td><div class="progress"><div style="width: 58%"></div></div> 58%</td><td>3.8★</td><td><span class="badge warning">Average</span></td></tr>
            </tbody>
          </table>
        </div>
      }

      <button class="btn-export" (click)="exportReport()">Export to CSV</button>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    h1 { color: #333; margin-bottom: 2rem; }
    h2 { color: #333; margin: 2rem 0 1rem; }
    h3 { color: #555; margin: 1.5rem 0 1rem; }
    .report-filters { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: flex; gap: 1rem; align-items: flex-end; flex-wrap: wrap; }
    .filter-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .filter-group label { font-weight: 500; color: #333; }
    .filter-group select, .filter-group input { padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; }
    .btn-generate { background: #1e3c72; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .report-section { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-top: 2rem; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .stat-card { background: #f8f9fa; padding: 1.5rem; border-radius: 8px; text-align: center; }
    .stat-value { font-size: 1.75rem; font-weight: bold; color: #1e3c72; }
    .stat-label { color: #666; margin-top: 0.5rem; }
    .chart-placeholder { display: flex; align-items: flex-end; gap: 1rem; height: 200px; padding: 1rem; background: #f8f9fa; border-radius: 8px; }
    .chart-bar { width: 60px; background: #1e3c72; color: white; text-align: center; padding-top: 0.5rem; border-radius: 4px 4px 0 0; }
    .report-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    .report-table th, .report-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .report-table th { background: #f8f9fa; font-weight: 600; }
    .progress { height: 20px; background: #e9ecef; border-radius: 10px; overflow: hidden; display: inline-block; width: 100px; margin-right: 0.5rem; }
    .progress div { height: 100%; background: #28a745; }
    .badge { padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem; }
    .badge.gold { background: #ffd700; color: #333; }
    .badge.silver { background: #c0c0c0; color: #333; }
    .badge.bronze { background: #cd7f32; color: white; }
    .badge.success { background: #28a745; color: white; }
    .badge.warning { background: #ffc107; color: #333; }
    .btn-export { background: #28a745; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; margin-top: 2rem; }
  `]
})
export class ReportsComponent {
  reportType = 'bookings';
  fromDate = '';
  toDate = '';

  stats = {
    totalBookings: 902,
    confirmedBookings: 756,
    pendingBookings: 89,
    cancelledBookings: 57,
    totalRevenue: 10457500,
    monthlyRevenue: 2847500,
    avgBookingValue: 1159,
    growthRate: 12.5,
    totalPassengers: 2847,
    newPassengers: 156,
    repeatPassengers: 892,
    topRoute: 'Delhi-Mumbai',
    activeTrains: 28,
    avgOccupancy: 70,
    onTimeRate: 92,
    mostBooked: 'Rajdhani Express'
  };

  onReportChange() {}
  generateReport() {}
  exportReport() {
    alert('Report exported successfully!');
  }
}