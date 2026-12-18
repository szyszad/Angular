import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LocationDto {
  id: number;
  city: string;
  country: string;
}

export interface MeasurementDto {
  id: number;
  date: string;
  celsius: number;
}

export interface LocationsResponse {
  _embedded: { locations: LocationDto[] };
}

export interface MeasurementsResponse {
  _embedded: { measurements: MeasurementDto[] };
}

@Injectable({
  providedIn: 'root',
})
export class Weather {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getLocations(): Observable<LocationsResponse> {
    return this.http.get<LocationsResponse>(`${this.apiUrl}/locations`);
  }

  getLocationById(id: number): Observable<LocationDto> {
    return this.http.get<LocationDto>(`${this.apiUrl}/locations/${id}`);
  }

  getMeasurementsByLocation(id: number): Observable<MeasurementsResponse> {
    return this.http.get<MeasurementsResponse>(`${this.apiUrl}/locations/${id}/measurements`);
  }
}