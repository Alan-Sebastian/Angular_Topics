import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../Services/Auth.Service';
import { catchError, map, Observable ,of} from 'rxjs';

export const authGuardGuard: CanActivateFn = (): boolean| Promise<boolean | UrlTree> | UrlTree |Observable<boolean | UrlTree> => {


   const router=inject(Router)
  const authservice=inject(AuthService)

  


  return authservice.userSubject.pipe(map(user=>{

    const logged=user?true:false
    
    if(logged){
      return true;
    }
    else{

      return router.createUrlTree(['/login'])

    }
  }),
  catchError(()=>{

    return of(router.createUrlTree(['/login']))
  })
)


};
