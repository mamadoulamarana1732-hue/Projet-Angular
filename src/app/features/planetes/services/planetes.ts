import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Planete } from '../types/planete.type';
import { ApiResponse } from '../../../shared/types/api-response.types';

@Injectable({
  providedIn: 'root',
})
export class PlanetesService {
  private readonly http = inject(HttpClient);
  private planetes = signal<Planete[]>([]);
  readonly episodeSignal = this.planetes.asReadonly();
  readonly url = 'https://rickandmortyapi.com/api/location';


 getPlanetesFromService(page: number = 1): Observable<ApiResponse<Planete[]>> {
    return this.http
      .get<ApiResponse<Planete[]>>(this.url, {
        params: { page: page },
      })
      .pipe(tap((response: ApiResponse<Planete[]>) => this.planetes.set(response.results)));
  }

 getPlanetes(page: number = 1): Observable<ApiResponse<Planete[]>> {
    return this.http.get<ApiResponse<Planete[]>>(this.url, {
      params: { page: page },
    });
  }
}
