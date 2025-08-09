import { inject, Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEventType, HttpEvent, HttpParams } from '@angular/common/http';
import { switchMap, take, tap } from 'rxjs/operators';

import { Observable,exhaustMap } from 'rxjs';
import { SignUpResponse } from '../Model/SignUpResponse';
import { User } from '../Model/User';
import { AuthService } from './Auth.Service';

export class AuthInterceptorService implements HttpInterceptor{

    authService=inject(AuthService)

    
   
    


    intercept(req: HttpRequest<any>, next: HttpHandler){




       return this.authService.userSubject.pipe(take(1),exhaustMap(user=>{

        console.log("auth interceptor")

        console.log(user)

         
       

        if(!user || !user.token){

            return next.handle(req);

        }
         console.log(user.token)

            const modifiedReq = req.clone({params:new HttpParams().set('auth',user.token)});

            console.log("req received",req)
            console.log("req snd",modifiedReq)

            return next.handle(modifiedReq);
            
        }));

    


       
    }
}















