import { Routes } from '@angular/router';
import { LoginScreen } from './components/login/login-screen';
import { MovieForm } from './components/movie-form/movie-form';
import { MoviesDetail } from './components/movies-detail/movies-detail';
import { MoviesList } from './components/movies-list/movies-list';
import { authguardGuard } from './guards/authguard-guard';

export const routes: Routes = [
    {path:"login", component:LoginScreen},
    {path:"cargar",component:MovieForm, canActivate:[authguardGuard]},
    {path:"peliculas/:id",component:MoviesDetail, canActivate:[authguardGuard]},
    {path:"peliculas",component:MoviesList, canActivate:[authguardGuard]},
    {path: "**", redirectTo:"peliculas"}
];
