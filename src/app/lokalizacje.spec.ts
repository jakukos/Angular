import { TestBed } from '@angular/core/testing';
import { Lokalizacje } from './lokalizacje';

describe('Lokalizacje', () => {
  let service: Lokalizacje;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lokalizacje);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
