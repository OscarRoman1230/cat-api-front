import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * CORE — ApiService
 * Servicio base para todas las peticiones HTTP al backend.
 *
 * Centraliza la URL base y provee métodos genéricos tipados.
 * Los servicios de feature (BreedService, AuthService) lo inyectan
 * y usan sus métodos en lugar de HttpClient directamente.
 *
 * Ventaja: si la URL base cambia, solo se cambia aquí.
 */
@Injectable({
  providedIn: 'root', // Singleton en toda la aplicación
})
export class ApiService {
  // URL base del backend — viene de environment.ts
  private readonly baseUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  /**
   * GET genérico y tipado.
   * @param endpoint - Ruta relativa (ej: '/breeds', '/breeds/abys')
   * @param params   - Query params opcionales
   */
  get<T>(endpoint: string, params?: Record<string, string | number>): Observable<T> {
    let httpParams = new HttpParams();

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }

    return this.http.get<T>(`${this.baseUrl}${endpoint}`, {
      params: httpParams,
    });
  }

  /**
   * POST genérico y tipado.
   * @param endpoint - Ruta relativa (ej: '/users/login')
   * @param body     - Cuerpo de la petición
   */
  post<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, body);
  }
}
