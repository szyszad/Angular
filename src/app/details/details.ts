import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Weather, WeatherLocation } from '../weather';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule, MatDividerModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  location?: WeatherLocation;
  requestedId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private weatherService: Weather
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.requestedId = idParam ? Number(idParam) : null;
      if (this.requestedId !== null) {
        this.location = this.weatherService.getLocationById(this.requestedId);
      }
    });
  }
}