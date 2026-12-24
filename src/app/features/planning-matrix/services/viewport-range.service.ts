import { Service } from '@angular/core';

export interface Range {
    start: number;
    end: number;
}

@Service()
export class ViewportRangeService {
    visibleRange(scrollTop: number, viewportHeight: number, rowHeight: number, total: number, buffer: number): Range {
        const first = Math.floor(scrollTop / rowHeight);
        const count = Math.ceil(viewportHeight / rowHeight);

        return {
            start: Math.max(0, first - buffer),
            end: Math.min(total, first + count + buffer)
        }
    }
}
