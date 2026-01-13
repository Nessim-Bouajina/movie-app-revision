import { Component, inject, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-movie-list',
  imports: [],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {

  movieservice = inject(MovieService);

  root = inject(Router);

  navigateto(id: number) {
    // Navigate to detail page using the movie id
    this.root.navigate([id]);
  }

  addToWishlist(movie: Movie, event: Event) {
    event.stopPropagation();
    this.movieservice.addToWishlist(movie);
  }

  ngOnInit(): void {
    this.movieservice.getmovie().subscribe();
  }
  
}
