import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Checkers } from './checkers';

describe('Checkers', () => {
  let component: Checkers;
  let fixture: ComponentFixture<Checkers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkers],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
