import { Pipe, PipeTransform } from '@angular/core';

// Grid layout of the sprite sheet:
// 4 columns x 6 rows. Each cell is 900px × 800px
// The image total size is 3600 × 4800 px
// Col 0 = x:0, Col 1 = x:900, Col 2 = x:1800, Col 3 = x:2700
// Row 0 = y:0, Row 1 = y:800, etc.

interface CircuitCell {
  col: number;
  row: number;
}

const CIRCUIT_MAP: { [key: string]: CircuitCell } = {
  bahrain:       { col: 1, row: 0 },
  jeddah:        { col: 2, row: 0 },
  albert_park:   { col: 3, row: 0 },
  baku:          { col: 0, row: 1 },
  miami:         { col: 1, row: 1 },
  imola:         { col: 2, row: 1 },
  monaco:        { col: 3, row: 1 },
  catalunya:     { col: 0, row: 2 },
  villeneuve:    { col: 1, row: 2 },
  red_bull_ring: { col: 2, row: 2 },
  silverstone:   { col: 3, row: 2 },
  hungaroring:   { col: 0, row: 3 },
  spa:           { col: 1, row: 3 },
  zandvoort:     { col: 2, row: 3 },
  monza:         { col: 3, row: 3 },
  marina_bay:    { col: 0, row: 4 },
  suzuka:        { col: 1, row: 4 },
  losail:        { col: 2, row: 4 },
  americas:      { col: 3, row: 4 },
  rodriguez:     { col: 0, row: 5 },
  interlagos:    { col: 1, row: 5 },
  vegas:         { col: 2, row: 5 },
  yas_marina:    { col: 3, row: 5 },
};

@Pipe({ name: 'circuitSprite' })
export class CircuitSpritePipe implements PipeTransform {
  /**
   * Returns an inline style object for rendering a cropped circuit
   * from the sprite sheet using background-position.
   *
   * Usage in template:
   *   [ngStyle]="circuitId | circuitSprite"
   */
  transform(circuitId: string): { [key: string]: string } {
    const cell = CIRCUIT_MAP[circuitId];
    if (!cell) {
      // Fallback — show top-left (logo area) with a dim filter
      return this.buildStyle(0, 0);
    }
    return this.buildStyle(cell.col, cell.row);
  }

  private buildStyle(col: number, row: number): { [key: string]: string } {
    // Sprite: 4 cols × 6 rows → background-size = 400% × 600%
    // Position: col/3 * 100% horizontally, row/5 * 100% vertically
    const posX = col === 0 ? '0%' : `${(col / 3) * 100}%`;
    const posY = row === 0 ? '0%' : `${(row / 5) * 100}%`;

    return {
      'background-image': 'url(assets/f1-circuits-2023-blue-afterdarkness.jpg)',
      'background-size': '400% 600%',
      'background-position': `${posX} ${posY}`,
      'background-repeat': 'no-repeat'
    };
  }
}
