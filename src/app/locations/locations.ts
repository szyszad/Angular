import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Weather, LocationDto } from '../weather';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class Locations implements OnInit {
  locations: LocationDto[] = [];
  errorMessage: string | null = null;

  constructor(
    private weatherService: Weather,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.weatherService.getLocations().subscribe({
      next: (res) => {
        console.log('Pobrane lokalizacje:', res);
        this.locations = res._embedded?.locations ?? [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Błąd pobierania lokalizacji:', err);
        this.errorMessage = `Błąd połączenia z backendem (status HTTP: ${err.status})`;
        this.cdr.detectChanges();
      }
    });
  }
}