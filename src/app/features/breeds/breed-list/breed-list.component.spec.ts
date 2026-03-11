import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreedListComponent } from './breed-list.component';

describe('BreedListComponent', () => {
  let component: BreedListComponent;
  let fixture: ComponentFixture<BreedListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreedListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreedListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
