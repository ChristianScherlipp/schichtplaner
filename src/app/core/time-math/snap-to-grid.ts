import { GRID_MS } from './time.constants';

export function snapToGrid(time: number): number {
    return Math.round( time / GRID_MS) * GRID_MS ;
}