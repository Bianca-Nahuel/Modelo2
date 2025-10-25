import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Movies } from '../../services/movies';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-form',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.css',
})
export class MovieForm {
 fb = inject(FormBuilder)
 form = this.fb.nonNullable.group({
  title: ["",[Validators.required,Validators.minLength(3)]],
  description: ["",[Validators.required]],
  duration: [0,[Validators.required,Validators.min(30),Validators.max(300)]]
 })

 moviesService = inject(Movies)
 router = inject(Router)


 submit(){
    this.moviesService.postMoive(this.form.value).subscribe(
      () => this.router.navigate(["peliculas"])
    )
 }

}
