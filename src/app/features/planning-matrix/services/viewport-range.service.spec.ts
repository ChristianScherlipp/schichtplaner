import { TestBed } from '@angular/core/testing';
import { ViewportRangeService } from './viewport-range.service';

describe('ViewportRangeService', () => {
  let service: ViewportRangeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ViewportRangeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
