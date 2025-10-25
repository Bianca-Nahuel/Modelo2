import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Login } from '../services/login';

export const authguardGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  let loginService = inject(Login)
  
  return loginService.isLogged? true : router.createUrlTree(["/login"]);
};
