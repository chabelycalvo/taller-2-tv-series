import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie } from '../serie';
import { series } from '../data';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.html',
  styleUrl: './series-list.css'
})
export class SeriesListComponent {
  series: Serie[] = series;

  get seasonsAverage(): number {
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    return Math.round(total / this.series.length);
  }
}
