import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router'; 
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { TaskDetailsComponent } from './dashboard/task-details/task-details.component';

import { authGuardGuard } from './AuthGuard/auth-guard.guard';

const routes: Routes = [ 
    { path: '', component: HomeComponent }, 
    { path: 'login', component: LoginComponent }, 
    { path: 'dashboard', component: DashboardComponent ,
      // children:[
      //   {path:'taskdetails',component:TaskDetailsComponent}
      // ],
      canActivate:[authGuardGuard]
    },  
  ]; 

@NgModule({
  imports: [RouterModule.forRoot(routes)], 
  exports: [RouterModule], 
  providers: []
})
export class RouteModule { }
