import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { NgForm } from '@angular/forms';
import { environment } from '../environments/environment.prod';
import { SignUpResponse } from '../Model/SignUpResponse';
import { BehaviorSubject, catchError, Observable, Subject, tap, throwError } from 'rxjs';
import { User } from '../Model/User';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService{

    http: HttpClient = inject(HttpClient);

    router=inject(Router)

    userSubject=new BehaviorSubject<User>(null);

    private tokenExpire;

    login(credentials:NgForm):Observable<any>{

        console.log("logging function")

        const loginDetails={email:credentials.value.email,password:credentials.value.password,returnSecureToken:true}

        console.log(loginDetails)

    return this.http.post<SignUpResponse>(`${environment.apis.UserCredentials.loginUrl}?key=${environment.apis.UserCredentials.apikey}`,loginDetails)
    .pipe(catchError(this.handleError),tap((res)=>{

        console.log(res)
         console.log("logging function2")
        this.handleUser(res)

    }));
   
    }

    signUp(credentials:NgForm):Observable<any>{

        console.log("signup function")


    const loginDetails={email:credentials.value.email,password:credentials.value.password,returnSecureToken:true}

        
    return this.http.post<SignUpResponse>('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAkr9KyrnLn5_9aWZIY0LEUJMG5ccpXCgM',loginDetails)
     .pipe(catchError(this.handleError),tap((res)=>{

        console.log(res)
    }));
    
    }

    logout(){
        this.userSubject.next(null);
        this.router.navigate(['/login'])
        if(this.tokenExpire){
            clearTimeout(this.tokenExpire)
        }

        this.tokenExpire=null
        localStorage.removeItem('user')
        
    }

    

    logError(data: {statusCode: number, errorMessage: string, datetime: Date}){
        this.http.post('https://angularsample-88bcb-default-rtdb.firebaseio.com/log.json', data)
        .subscribe();
    }

    fetcherrors(){
        this.http.get('https://angularsample-88bcb-default-rtdb.firebaseio.com/task.json')
        .subscribe((data) => {
            console.log(data);
        })
    }




    private handleError(err){

        console.log(err)
    

       let errorMessage;

            switch(err.error.error.message){

                case 'EMAIL_EXISTS': errorMessage="This Email is Already Exist"
                                    break;

                case 'INVALID_PASSWORD': errorMessage="The password is invalid"
                                        break;
                 case 'USER_DISABLED':errorMessage="The user account has been disabled by an administrator."
                                      break;
                                      
                case 'INVALID_LOGIN_CREDENTIALS':errorMessage="Invalid Login Credentials"
            }
            console.log(errorMessage)
             return throwError(() => errorMessage);

    }

    autologin(){
         const userData=JSON.parse(localStorage.getItem('user'))

          if(!userData){
            return;
          }

         const loggedUser=new User(userData.email,userData.id,userData._token,userData._expiresIn)

         console.log(loggedUser)
        

        if(loggedUser){

            this.userSubject.next(loggedUser)

            const expire=new Date(userData._expiresIn).getTime()-new Date().getTime();
            this.autologout(expire)
         }

    }


    autologout(expire:number){

        this.tokenExpire=setTimeout(() => {

            this.logout();
            
        }, 100000);

      

       

    }


   private handleUser(userDetails){

    const expireTime=userDetails.expiresIn*1000+ +new Date().getTime();
    
    const expireIn=new Date(expireTime);

     const user=new User(userDetails.email,userDetails.localId,userDetails.idToken,expireIn);

     this.userSubject.next(user)

     this.autologout(expireIn.getTime()-new Date().getTime())

        localStorage.setItem('user',JSON.stringify(user))

    }
}