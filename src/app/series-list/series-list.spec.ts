import { Component } from '@angular/core';
import { Serie } from '../serie';
import { series } from '../data';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html'
})
export class SeriesListComponent {
  series: Serie[] = series;

  get seasonsAverage(): number {
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    return Math.round(total / this.series.length);
  }
}
