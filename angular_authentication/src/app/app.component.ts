import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from './Services/Auth.Service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'angular-http-client';

  authService=inject(AuthService)


ngOnInit(): void {

  console.log("ap compo")
  
  this.authService.autologin();
}




}
