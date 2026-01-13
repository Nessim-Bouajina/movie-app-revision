import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { MovieDetail } from './components/movie-detail/movie-detail';
import { Wishlist } from './components/wishlist/wishlist';

export const routes: Routes = [
    {path: '', component: MovieList},
    {path: 'wishlist', component: Wishlist},
    {path: ':id', component: MovieDetail},
    {path: '**', component: MovieList}
    
];
