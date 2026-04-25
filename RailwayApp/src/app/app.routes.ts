import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SearchTrainsComponent } from './components/search-trains/search-trains.component';
import { BookTicketComponent } from './components/book-ticket/book-ticket.component';
import { TicketConfirmationComponent } from './components/ticket-confirmation/ticket-confirmation.component';
import { PnrCheckComponent } from './components/pnr-check/pnr-check.component';
import { BookingsComponent } from './components/bookings/bookings.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'search', component: SearchTrainsComponent },
  { path: 'book/:id', component: BookTicketComponent },
  { path: 'confirmation', component: TicketConfirmationComponent },
  { path: 'pnr', component: PnrCheckComponent },
  { path: 'pnr/:pnr', component: PnrCheckComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: '**', redirectTo: '' }
];