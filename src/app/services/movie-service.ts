import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';
import { Movie } from '../interfaces/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {

  private httpclient = inject(HttpClient);
  private apikey = environment.apikey;

  public movielist: Movie[] = [];
  public wishlist: Movie[] = [];

  getmovie() {
    return this.httpclient
      .get<{ results: Movie[] }>(
        `https://api.themoviedb.org/3/movie/popular?api_key=${this.apikey}&language=en-US&page=1`
      )
      .pipe(
        map((response) => {
          this.movielist = response.results ?? [];
          return this.movielist;
        })
      );
  }

  getmoviebyid(id: number) {
    return this.httpclient
      .get<Movie>(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${this.apikey}&language=en-US`
      ).pipe(
        map((respoonse:any) => respoonse
        )
      );
  }

  addToWishlist(movie: Movie) {
    const exists = this.wishlist.some((m) => m.id === movie.id);
    if (!exists) {
      // create new array to help change detection
      this.wishlist = [...this.wishlist, movie];
    }
  }

  removeFromWishlist(id: number) {
    const next = this.wishlist.filter((m) => m.id !== id);
    this.wishlist = next;
  }

  isInWishlist(id: number): boolean {
    return this.wishlist.some((m) => m.id === id);
  }
  
}
