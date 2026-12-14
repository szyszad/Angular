import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Weather, WeatherLocation } from '../weather';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink],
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