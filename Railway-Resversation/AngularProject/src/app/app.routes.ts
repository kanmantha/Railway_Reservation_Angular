import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HomeComponent } from './components/home/home.component';
import { SearchTrainsComponent } from './components/search-trains/search-trains.component';
import { BookTicketComponent } from './components/book-ticket/book-ticket.component';
import { TicketConfirmationComponent } from './components/ticket-confirmation/ticket-confirmation.component';
import { PnrCheckComponent } from './components/pnr-check/pnr-check.component';
import { BookingsComponent } from './components/bookings/bookings.component';
import { ManageTrainsComponent } from './components/manage-trains/manage-trains.component';
import { ManagePassengersComponent } from './components/manage-passengers/manage-passengers.component';
import { ManageStationsComponent } from './components/manage-stations/manage-stations.component';
import { ManageScheduleComponent } from './components/manage-schedule/manage-schedule.component';
import { ReportsComponent } from './components/reports/reports.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'home', component: HomeComponent },
  { path: 'search', component: SearchTrainsComponent },
  { path: 'book/:id', component: BookTicketComponent },
  { path: 'confirmation', component: TicketConfirmationComponent },
  { path: 'pnr', component: PnrCheckComponent },
  { path: 'pnr/:pnr', component: PnrCheckComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: 'manage-trains', component: ManageTrainsComponent },
  { path: 'manage-passengers', component: ManagePassengersComponent },
  { path: 'manage-stations', component: ManageStationsComponent },
  { path: 'manage-schedule', component: ManageScheduleComponent },
  { path: 'reports', component: ReportsComponent },
  { path: '**', redirectTo: '/login' }
];