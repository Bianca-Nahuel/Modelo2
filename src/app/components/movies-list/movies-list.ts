import { Component, inject } from '@angular/core';
import { Movies } from '../../services/movies';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterEvent } from '@angular/router';

@Component({
  selector: 'app-movies-list',
  imports: [],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.css',
})
export class MoviesList {
 router = inject(Router)
 movieService = inject(Movies)
 movies = toSignal(this.movieService.getAllMovies())

 navigateToDetail(id: string){
   this.router.navigate(["peliculas",id])
 }

}
