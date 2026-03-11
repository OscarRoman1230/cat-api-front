import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BreedsNavComponent } from '../breeds-nav/breeds-nav.component';
import { BreedService } from '../../../core/services/breed.service';
import { Breed } from '../../../core/models';

@Component({
  selector: 'app-breed-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    BreedsNavComponent,
  ],
  templateUrl: './breed-table.component.html',
  styleUrl: './breed-table.component.scss',
})
export class BreedTableComponent implements OnInit, AfterViewInit {
  displayedColumns = ['name', 'origin', 'lifeSpan', 'temperament', 'energyLevel', 'intelligence'];
  dataSource       = new MatTableDataSource<Breed>([]);
  searchQuery      = '';
  isLoading        = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort)      sort!: MatSort;

  constructor(private readonly breedService: BreedService) {}

  ngOnInit(): void {
    this.loadAllBreeds();
  }

  /**
   * AfterViewInit garantiza que paginator y sort estén disponibles.
   * Se conectan aquí para el caso en que los datos carguen antes que la vista.
   */
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort      = this.sort;
  }

  loadAllBreeds(): void {
    this.isLoading = true;
    this.breedService.getAllBreeds().subscribe({
      next: (breeds) => {
        this.dataSource                   = new MatTableDataSource<Breed>(breeds);
        this.dataSource.paginator         = this.paginator;
        this.dataSource.sort              = this.sort;
        this.dataSource.filterPredicate   = this.createFilterPredicate();
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; },
    });
  }

  onSearch(): void {
    this.dataSource.filter = this.searchQuery.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  clearSearch(): void {
    this.searchQuery       = '';
    this.dataSource.filter = '';
  }

  /**
   * Filtro personalizado: busca en name, origin y temperament simultáneamente.
   */
  private createFilterPredicate(): (data: Breed, filter: string) => boolean {
    return (data: Breed, filter: string): boolean => {
      const searchStr = `${data.name} ${data.origin} ${data.temperament}`.toLowerCase();
      return searchStr.includes(filter);
    };
  }

  getRatingStars(value: number): string {
    return '★'.repeat(value) + '☆'.repeat(5 - value);
  }
}
