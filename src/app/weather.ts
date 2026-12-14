import { Injectable } from '@angular/core';

export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  temperature: number;
  humidity: number;
  condition: string;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class Weather {
  private locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL', temperature: 8.5, humidity: 78, condition: 'Pochmurno', date: '2026-12-14' },
    { id: 2, city: 'Warszawa', country: 'PL', temperature: 6.0, humidity: 72, condition: 'Słonecznie', date: '2026-12-14' },
    { id: 3, city: 'Berlin', country: 'DE', temperature: 9.2, humidity: 65, condition: 'Lekki deszcz', date: '2026-12-14' }
  ];

  getLocations(): WeatherLocation[] {
    return this.locations;
  }

  getLocationById(id: number): WeatherLocation | undefined {
    return this.locations.find(loc => loc.id === id);
  }
}