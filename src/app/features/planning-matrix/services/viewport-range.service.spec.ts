import { TestBed } from '@angular/core/testing';
import { ViewportRangeService } from './viewport-range.service';

describe('ViewportRangeService', () => {
  let service: ViewportRangeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ViewportRangeService);
  });

  it('adds a buffer around the visible rows', () => {
    expect(service.visibleRange(600, 800, 60, 214, 3)).toEqual({ start: 7, end: 27 });
  });

  it('does not start before the first row', () => {
    expect(service.visibleRange(0, 800, 60, 214, 3)).toEqual({ start: 0, end: 17 });
  });

  it('does not end after the last row', () => {
    expect(service.visibleRange(12500, 800, 60, 214, 3)).toEqual({ start: 205, end: 214 });
  });
});
