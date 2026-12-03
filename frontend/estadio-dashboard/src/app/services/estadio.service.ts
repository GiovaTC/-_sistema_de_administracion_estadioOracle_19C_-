import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Estadio } from '../models/estadio.model';

@Injectable({
  providedIn: 'root'
})
export class EstadioService {

  private apiUrl = 'http://localhost:8080/api/estadios';

  constructor(private http: HttpClient) {}

  listar(): Observable<Estadio[]> {
    return this.http.get<Estadio[]>(this.apiUrl);
  }

  buscar(id: number): Observable<Estadio> {
    return this.http.get<Estadio>(`${this.apiUrl}/${id}`);
  }

  guardar(estadio: Estadio): Observable<Estadio> {
    return this.http.post<Estadio>(this.apiUrl, estadio);
  }

  actualizar(id: number, estadio: Estadio): Observable<Estadio> {
    return this.http.put<Estadio>(
      `${this.apiUrl}/${id}`,
      estadio
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
} 