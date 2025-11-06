import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { series } from './data';
import { Serie } from './serie';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
})
export class App {
  series = series;
  selectedSerie: Serie | null = null;

  selectSerie(s: Serie) {
    this.selectedSerie = s;
  }
}
