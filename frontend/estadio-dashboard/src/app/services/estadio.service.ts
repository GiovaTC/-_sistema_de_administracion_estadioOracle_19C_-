import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Estadio {
  id?: number;
  nombre: string;
  ciudad: string;
  direccion: string;
  capacidad: number;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class EstadioService {

  private api =
    'http://localhost:8080/api/estadios';

  constructor(private http: HttpClient) {}

  listar(): Observable<Estadio[]> {
    return this.http.get<Estadio[]>(this.api);
  }

  buscar(id: number): Observable<Estadio> {
    return this.http.get<Estadio>(
      `${this.api}/${id}`
    );
  }

  guardar(estadio: Estadio): Observable<Estadio> {
    return this.http.post<Estadio>(
      this.api,
      estadio
    );
  }

  actualizar(
    id: number,
    estadio: Estadio
  ): Observable<Estadio> {

    return this.http.put<Estadio>(
      `${this.api}/${id}`,
      estadio
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.api}/${id}`
    );
  }
}