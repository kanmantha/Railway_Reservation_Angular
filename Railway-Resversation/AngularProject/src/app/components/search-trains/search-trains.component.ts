import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RailwayService, Train, TrainSearch } from '../../services/railway.service';

@Component({
  selector: 'app-search-trains',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-trains.component.html',
  styleUrl: './search-trains.component.css'
})
export class SearchTrainsComponent {
  private railwayService = inject(RailwayService);
  private router = inject(Router);
  
  stations: string[] = [];
  trains: Train[] = [];
  search: TrainSearch = { sourceStation: '', destinationStation: '', date: '' };
  
  get minDate(): string {
    return new Date().toISOString().split('T')[0];
  }
  
  constructor() {
    this.search.date = this.minDate;
    this.railwayService.getStations().subscribe({
      next: (data) => this.stations = data,
      error: () => console.error('Failed to load stations')
    });
  }
  
  isValid(): boolean {
    return !!(this.search.sourceStation && this.search.destinationStation && this.search.date && 
             this.search.sourceStation !== this.search.destinationStation);
  }
  
  searchTrains() {
    if (!this.isValid()) return;
    console.log('Searching with:', this.search);
    this.railwayService.searchTrains(this.search).subscribe({
      next: (data) => { 
        console.log('Results:', data);
        this.trains = data; 
      },
      error: (err) => { 
        console.error('Search failed:', err);
        alert('Search failed. Please check console for details.');
      }
    });
  }
  
  selectTrain(train: Train) {
    this.router.navigate(['/book', train.trainId]);
  }
}