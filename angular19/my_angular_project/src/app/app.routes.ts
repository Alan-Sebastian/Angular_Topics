import { Routes } from '@angular/router';
import { AdminComponent } from './Components/admin/admin.component';
import { DataBindingComponent } from './Components/data-binding/data-binding.component';
import { NgClassComponent } from './Components/ng-class/ng-class.component';
import { NgIfComponent } from './Components/ng-if/ng-if.component';
import { NgStyleComponent } from './Components/ng-style/ng-style.component';
import { UserComponent } from './Components/user/user.component';

export const routes: Routes = [
    
    {path:'',redirectTo:'admin',pathMatch:'full'},
{ path: 'admin', component:AdminComponent},  
  { path: 'databinding', component: DataBindingComponent} ,
  { path: 'ng-class', component: NgClassComponent},
  { path: 'ng-if', component:NgIfComponent},
  { path: 'ng-style', component:NgStyleComponent},
  {path:'user',component:UserComponent},  
];
