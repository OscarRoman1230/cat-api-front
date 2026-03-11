import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { CatImage, ApiResponse } from '../models';

/**
 * CORE — ImageService
 * Servicio para consumir los endpoints de imágenes del backend.
 */
@Injectable({
  providedIn: 'root',
})
export class ImageService {
  constructor(private readonly apiService: ApiService) {}

  /**
   * Obtiene imágenes de una raza específica.
   * GET /api/imagesbybreedid?breed_id=:id&limit=:n
   *
   * @param breedId - ID de la raza
   * @param limit   - Cantidad de imágenes (default 10)
   */
  getImagesByBreedId(breedId: string, limit: number = 10): Observable<CatImage[]> {
    return this.apiService
      .get<ApiResponse<CatImage[]>>('/imagesbybreedid', {
        breed_id: breedId,
        limit,
      })
      .pipe(map((response) => response.data));
  }
}
