import { Component, inject } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Movies } from '../../services/movies';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movies-detail',
  imports: [],
  templateUrl: './movies-detail.html',
  styleUrl: './movies-detail.css',
})
export class MoviesDetail {
 route = inject(ActivatedRoute);
  movieService = inject(Movies);

  id = this.route.snapshot.paramMap.get('id')!;
  movie = toSignal(this.movieService.getMovie(this.id));
}
