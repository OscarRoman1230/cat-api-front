import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { BreedsNavComponent } from '../breeds-nav/breeds-nav.component';
import { BreedService } from '../../../core/services/breed.service';
import { ImageService } from '../../../core/services/image.service';
import { Breed, CatImage } from '../../../core/models';

@Component({
  selector: 'app-breed-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    BreedsNavComponent,
  ],
  templateUrl: './breed-list.component.html',
  styleUrl: './breed-list.component.scss',
})
export class BreedListComponent implements OnInit {
  breeds: Breed[]             = [];
  selectedBreed: Breed | null = null;
  images: CatImage[]          = [];
  currentImageIndex           = 0;
  isLoadingBreeds             = false;
  isLoadingImages             = false;
  isTransitioning             = false;

  constructor(
    private readonly breedService: BreedService,
    private readonly imageService: ImageService,
  ) {}

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.isLoadingBreeds = true;
    this.breedService.getAllBreeds().subscribe({
      next: (breeds) => {
        this.breeds          = breeds;
        this.isLoadingBreeds = false;
      },
      error: () => { this.isLoadingBreeds = false; },
    });
  }

  onBreedSelected(breedId: string): void {
    this.selectedBreed     = this.breeds.find((b) => b.id === breedId) || null;
    this.images            = [];
    this.currentImageIndex = 0;

    if (!this.selectedBreed) return;

    this.isLoadingImages = true;
    this.imageService.getImagesByBreedId(breedId, 10).subscribe({
      next: (images) => {
        this.images          = images;
        this.isLoadingImages = false;
        // Precargar todas las imágenes en background para navegación fluida
        this.preloadImages(images.map((img) => img.url));
      },
      error: () => { this.isLoadingImages = false; },
    });
  }

  // ── Carrusel ──────────────────────────────────────────────────────────────

  prevImage(): void {
    this.changeImage(
      (this.currentImageIndex - 1 + this.images.length) % this.images.length,
    );
  }

  nextImage(): void {
    this.changeImage(
      (this.currentImageIndex + 1) % this.images.length,
    );
  }

  goToImage(index: number): void {
    this.changeImage(index);
  }

  private changeImage(newIndex: number): void {
    if (this.isTransitioning) return;
    this.isTransitioning   = true;
    this.currentImageIndex = newIndex;
    setTimeout(() => { this.isTransitioning = false; }, 300);
  }

  /**
   * Precarga imágenes en el caché del navegador.
   * Cuando el usuario navega al siguiente slide, la imagen ya está descargada.
   */
  private preloadImages(urls: string[]): void {
    urls.forEach((url) => {
      const img = new Image();
      img.src   = url;
    });
  }

  // ── Helpers de template ───────────────────────────────────────────────────

  getTemperamentList(): string[] {
    return this.selectedBreed?.temperament.split(', ') || [];
  }

  getRatingArray(value: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i < value ? 1 : 0);
  }
}
