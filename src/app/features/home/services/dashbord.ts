import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  private api = 'https://rickandmortyapi.com/api';

  getCharacters(): Observable<any> {
    return this.http.get(`${this.api}/character`);
  }

  getLocations(): Observable<any> {
    return this.http.get(`${this.api}/location`);
  }

  getEpisodes(): Observable<any> {
    return this.http.get(`${this.api}/episode`);
  }

}