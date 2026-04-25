import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TrainSearch {
  sourceStation: string;
  destinationStation: string;
  date: string;
}

export interface Train {
  trainId: number;
  trainNumber: string;
  trainName: string;
  sourceStation: string;
  destinationStation: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  availableSeats: number;
  fare: number;
}

export interface Passenger {
  name: string;
  gender: string;
  age: number;
  aadharNumber: string;
}

export interface ReservationRequest {
  trainId: number;
  passenger: Passenger;
}

export interface ReservationResult {
  pnr: string;
  trainNumber: string;
  trainName: string;
  sourceStation: string;
  destinationStation: string;
  travelDate: string;
  departureTime: string;
  passengerName: string;
  seatNumber: number;
  totalFare: number;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class RailwayService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5073/api';

  getStations(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/stations`);
  }

  searchTrains(search: TrainSearch): Observable<Train[]> {
    return this.http.post<Train[]>(`${this.apiUrl}/trains/search`, search);
  }

  getTrains(): Observable<Train[]> {
    return this.http.get<Train[]>(`${this.apiUrl}/trains`);
  }

  getTrain(id: number): Observable<Train> {
    return this.http.get<Train>(`${this.apiUrl}/trains/${id}`);
  }

  bookTicket(reservation: ReservationRequest): Observable<ReservationResult> {
    return this.http.post<ReservationResult>(`${this.apiUrl}/reservations`, reservation);
  }

  getReservation(pnr: string): Observable<ReservationResult> {
    return this.http.get<ReservationResult>(`${this.apiUrl}/reservations/${pnr}`);
  }

  getBookings(): Observable<ReservationResult[]> {
    return this.http.get<ReservationResult[]>(`${this.apiUrl}/bookings`);
  }
}