import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class  Movies {
  http = inject(HttpClient)
  baseUrl = "http://localhost:3000/movies"

  getAllMovies(){
    return this.http.get<Movie[]>(this.baseUrl)
  }

  getMovie(id:string){
    return this.http.get<Movie>(`${this.baseUrl}/${id}`)
  }

  postMoive(movie:Partial<Movie>){
    return this.http.post<Movie>(this.baseUrl,movie)
  }

}
