import { TestBed } from '@angular/core/testing';
import { Pomiary } from './pomiary';

describe('Pomiary', () => {
  let service: Pomiary;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pomiary);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
