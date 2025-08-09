import { Component, inject, OnInit } from '@angular/core';

import { User } from '../Model/User';
import { Router } from '@angular/router';
import { AuthService } from '../Services/Auth.Service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  authService=inject(AuthService)

  isLoggedIn:boolean;

  router=inject(Router)

  ngOnInit(): void {

    this.authService.userSubject.subscribe((userResponse:User)=>{
      console.log("header component usersubject")
      console.log(userResponse)
      this.isLoggedIn=userResponse? true :false
    })
    
  }

  onClickLogout()
  {
    this.authService.logout()

    this.router.navigate(['/login'])

  }

}
