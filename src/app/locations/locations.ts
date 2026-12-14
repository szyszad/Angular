import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Weather, WeatherLocation } from '../weather';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class Locations implements OnInit {
  locations: WeatherLocation[] = [];

  constructor(private weatherService: Weather) {}

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}