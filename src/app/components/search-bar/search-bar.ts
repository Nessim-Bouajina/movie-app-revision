import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { MovieService } from '../../services/movie-service';


@Component({
  selector: 'app-search-bar',
  imports: [FontAwesomeModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  faMagnifyingGlass = faMagnifyingGlass;

  movieservice = inject(MovieService);

  getmovie(title: string) {
    this.movieservice.getmovie().subscribe((movies: any[]) => {
      const filtered = movies.filter((movie: any) =>
        movie.title?.toLowerCase().includes(title.toLowerCase())
      );
      this.movieservice.movielist = filtered;
      console.log('Filtered movies:', filtered);
    });
  }
  

}
