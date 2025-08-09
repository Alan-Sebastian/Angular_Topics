import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OverviewComponent } from './overview/overview.component';
import { StatsComponent } from './stats/stats.component';
import { authGuardGuard } from '../AuthGuard/auth-guard.guard';
import { DashboardComponent } from './dashboard.component';
const routes: Routes = [

{path:'',
  canActivate:[authGuardGuard],
  children:[
    {path:'overview',component:OverviewComponent},
      {path:'stats',component:StatsComponent}
  ]
}

  //  { path: 'dashboard', component: DashboardComponent ,
  //   canActivate:[authGuardGuard],
  //   children:[
        // {path:'create',component:CreateTaskComponent},
        // {path:'overview',
        // component:OverviewComponent
        // loadChildren:()=>import('./dashboard.module').then((m)=>m.DashboardModule)},
        // },
        // {path:'stats',component:StatsComponent},
        // {path:'taskdetails',component:TaskDetailsComponent}
      // ],
    // },  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule 
{



}
