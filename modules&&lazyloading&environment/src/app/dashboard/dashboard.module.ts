  import { NgModule } from "@angular/core";
  import { CreateTaskComponent } from "./create-task/create-task.component";
  import { TaskDetailsComponent } from "./task-details/task-details.component";
  import { DashboardComponent } from "./dashboard.component";
  import { CommonModule } from "@angular/common";
  import { SharedModule } from "../shared.module";
  import { OverviewComponent } from './overview/overview.component';
  import { StatsComponent } from './stats/stats.component';
  import { DashboardRoutingModule } from "./dashboard-routing.module";
import { RouterModule } from "@angular/router";

  @NgModule({
      declarations:[
        DashboardComponent,
          CreateTaskComponent,
      TaskDetailsComponent,
      OverviewComponent,
      StatsComponent
      ],
      imports: [
        CommonModule,
        RouterModule,
    SharedModule
    ],
    exports:[
      DashboardRoutingModule
    ],
      providers:[]
  })

  export class DashboardModule { }