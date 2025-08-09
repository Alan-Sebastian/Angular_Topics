import { Component, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../Services/Auth.Service';
import { Observable } from 'rxjs';
import { SignUpResponse } from '../Model/SignUpResponse';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {


logService=inject(AuthService)

router=inject(Router);

  isLoginMode:boolean=true

  isLoading:boolean=false

  errorMessage:string;

  authObservable:Observable<SignUpResponse>;


switchMode(){

  this.isLoginMode=!this.isLoginMode

}







  submitLoginDetails(credentials:NgForm){


    const {email,password}=credentials.value

    if(credentials.valid && this.isLoginMode){

      this.isLoading=true
      this.authObservable=this.logService.login(credentials);
    }
    else if(credentials.valid && this.isLoginMode==false){

      this.isLoading=true
      this.hideStackBar();
      this.authObservable= this.logService.signUp(credentials)
  }
  else if(!password || password.length <8){
    this.errorMessage="Invalid Password"
    this.hideStackBar();
  }
  else{
    this.errorMessage="Invalid Username or Password"
  }
  this.authObservable.subscribe({
    next:(res)=>{
      this.isLoading=false
       this.router.navigate(['/dashboard/overview'])
    },
    error:(err)=>{
      this.errorMessage=err
      this.isLoading=false
      this.hideStackBar();
    }
  })

  credentials.reset();
  }

hideStackBar(){
setTimeout(() => {
  this.errorMessage=null
},3000);
}

}
