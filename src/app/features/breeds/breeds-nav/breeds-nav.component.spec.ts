import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreedsNavComponent } from './breeds-nav.component';

describe('BreedsNavComponent', () => {
  let component: BreedsNavComponent;
  let fixture: ComponentFixture<BreedsNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreedsNavComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreedsNavComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
