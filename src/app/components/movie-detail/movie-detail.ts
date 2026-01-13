import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-movie-detail',
  imports: [],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private movieservice = inject(MovieService);

  movie?: Movie;
  loading = true;
  error = '';

  get inWishlist(): boolean {
    return this.movie ? this.movieservice.isInWishlist(this.movie.id) : false;
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (!id) {
      this.error = 'Movie introuvable';
      this.loading = false;
      return;
    }

    this.movieservice.getmoviebyid(id).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement du film';
        this.loading = false;
      }
    });
  }

  addToWishlist() {
    if (this.movie) {
      this.movieservice.addToWishlist(this.movie);
    }
  }

  removeFromWishlist() {
    if (this.movie) {
      this.movieservice.removeFromWishlist(this.movie.id);
    }
  }

}
