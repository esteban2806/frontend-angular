import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://127.0.0.1:8000/api'; // URL base de tu backend

  constructor(private http: HttpClient) { }

  // 🔹 Obtener todos los equipos
  obtenerEquipos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/teams`);
  }

  // 🔹 Registrar un nuevo equipo
  registrarEquipo(nombre: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/teams`, { name: nombre });
  }

  // 🔹 Obtener la tabla de posiciones (standings)
  obtenerStandings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/standings`);
  }

  // 🔹 Obtener todos los partidos
  obtenerPartidos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/matches`);
  }

  
  eliminarEquipo(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/teams/${id}`);
  }
  generarPartidos(): Observable<any> {
    return this.http.post(`${this.baseUrl}/matches/generate`, {});
  }

  actualizarResultado(id: number, home_goals: number, away_goals: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/matches/${id}/result`, {
      home_goals,
      away_goals
    });
  }


}
