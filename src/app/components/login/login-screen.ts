import { Component, inject } from '@angular/core';
import { Login } from '../../services/login';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginScreen{
 loginService = inject(Login)


 changeState(){
  this.loginService.isLogged = !this.loginService.isLogged
 }

}
