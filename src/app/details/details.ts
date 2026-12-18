import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Weather, LocationDto, MeasurementDto } from '../weather';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule, MatDividerModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  location?: LocationDto;
  measurements: MeasurementDto[] = [];
  requestedId: number | null = null;
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private weatherService: Weather,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.requestedId = idParam ? Number(idParam) : null;
      if (this.requestedId !== null) {
        this.weatherService.getLocationById(this.requestedId).subscribe({
          next: (loc) => {
            this.location = loc;
            this.errorMessage = null;
            this.cdr.detectChanges();
          },
          error: (err) => {
            this.location = undefined;
            this.errorMessage = `Nie udało się pobrać lokalizacji (HTTP ${err.status})`;
            this.cdr.detectChanges();
          }
        });

        this.weatherService.getMeasurementsByLocation(this.requestedId).subscribe({
          next: (res) => {
            this.measurements = res._embedded?.measurements ?? [];
            this.cdr.detectChanges();
          },
          error: () => {
            this.measurements = [];
            this.cdr.detectChanges();
          }
        });
      }
    });
  }
}