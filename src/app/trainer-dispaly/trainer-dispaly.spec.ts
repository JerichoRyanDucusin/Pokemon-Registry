import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerDispaly } from './trainer-dispaly';

describe('TrainerDispaly', () => {
  let component: TrainerDispaly;
  let fixture: ComponentFixture<TrainerDispaly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerDispaly],
    }).compileComponents();

    fixture = TestBed.createComponent(TrainerDispaly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
