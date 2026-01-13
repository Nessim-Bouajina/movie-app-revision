import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  movieservice = inject(MovieService);
  router = inject(Router);

  navigateto(id: number) {
    this.router.navigate([id]);
  }
}
