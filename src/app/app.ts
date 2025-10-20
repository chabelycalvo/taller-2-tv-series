import { Component } from '@angular/core';
import { SeriesListComponent } from './series-list/series-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SeriesListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'tv-series';
}
