import { Service } from '@angular/core';

export interface Range {
    start: number;
    end: number;
}

@Service()
export class ViewportRangeService {
    visibleRange(offset: number, viewportSize: number, itemSize: number, total: number, buffer: number): Range {
        const first = Math.floor(offset / itemSize);
        const count = Math.ceil(viewportSize / itemSize);

        return {
            start: Math.max(0, first - buffer),
            end: Math.min(total, first + count + buffer)
        }
    }
}
