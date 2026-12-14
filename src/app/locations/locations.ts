import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Weather, WeatherLocation } from '../weather';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [RouterLink],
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