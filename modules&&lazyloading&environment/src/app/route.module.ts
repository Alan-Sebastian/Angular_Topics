import {  NgModule } from '@angular/core';
import { Routes, RouterModule, PreloadAllModules } from '@angular/router'; 
import { HomeComponent } from './home/home.component';


const routes: Routes = [ 
    { path: '', component: HomeComponent },
    {path:'login',loadChildren:()=>import('./login/Auth.module').then((a)=>a.AuthModule)},  //lazy loading 
    {path:'dashboard',loadChildren:()=>import('./dashboard/dashboard.module').then((c)=>c.DashboardModule)} //lazy loading
  ]; 

@NgModule({
  imports: [RouterModule.forRoot(routes,{preloadingStrategy:PreloadAllModules})], 
  exports: [RouterModule], 
  providers: []
})
export class RouteModule
{

}
