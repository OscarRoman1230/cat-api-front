import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Breed, ApiResponse } from '../models';

@Injectable({
  providedIn: 'root',
})
export class BreedService {
  // Caché en memoria — se mantiene durante toda la sesión
  private breedsCache: Breed[] | null = null;

  constructor(private readonly apiService: ApiService) {}

  getAllBreeds(): Observable<Breed[]> {
    // Si ya tenemos las razas en caché, retornar inmediatamente sin llamar al backend
    if (this.breedsCache) {
      return of(this.breedsCache);
    }

    return this.apiService
      .get<ApiResponse<Breed[]>>('/breeds')
      .pipe(
        map((response) => response.data),
        tap((breeds) => {
          // Guardar en caché para futuras llamadas
          this.breedsCache = breeds;
        }),
      );
  }

  getBreedById(breedId: string): Observable<Breed> {
    // Si tenemos caché, buscar directamente sin llamar al backend
    if (this.breedsCache) {
      const breed = this.breedsCache.find((b) => b.id === breedId);
      if (breed) return of(breed);
    }

    return this.apiService
      .get<ApiResponse<Breed>>(`/breeds/${breedId}`)
      .pipe(map((response) => response.data));
  }

  searchBreeds(query: string): Observable<Breed[]> {
    // Si tenemos caché, filtrar localmente sin llamar al backend
    if (this.breedsCache) {
      const filtered = this.breedsCache.filter((b) =>
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.temperament.toLowerCase().includes(query.toLowerCase()) ||
        b.origin.toLowerCase().includes(query.toLowerCase()),
      );
      return of(filtered);
    }

    return this.apiService
      .get<ApiResponse<Breed[]>>('/breeds/search', { q: query })
      .pipe(map((response) => response.data));
  }
}
