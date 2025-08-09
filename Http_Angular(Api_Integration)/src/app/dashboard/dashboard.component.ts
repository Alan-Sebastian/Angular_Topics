import { Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges, inject } from '@angular/core';
import { Task } from 'src/app/Model/Task';
import { TaskService } from '../Services/task.service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, Subscription, throwError } from 'rxjs';
import { LogService } from '../Services/log.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit,OnDestroy{

// Dependencies
taskService = inject(TaskService);
logService = inject(LogService);

// UI State
showCreateTaskForm = false;
showUpdateTaskForm = false;
showTaskDetails = false;
loader = false;
errorMessage: string = '';

// Data
tasks: Task[] = [];
tasksToEdit: Task;

currentTask:Task

// Subscriptions
errSubscribtion: Subscription;






  ngOnInit(): void {

    this.loadTasks();

    this.errSubscribtion=this.taskService.errorMessageSubject.subscribe({next:(httpError)=>{

    this.setErrorMessage(httpError);
  }});
  }

  ngOnDestroy(): void {
    
    this.errSubscribtion.unsubscribe();
  }


  loadTasks()
  {

    this.loader=true

 this.taskService.getTask().pipe(
      catchError(err=>{

        const errorObject={statusCode:err.status,errorMessage:err.message,errorDate:new Date()}

        this.logService.logError(errorObject)

        return throwError(()=>err)
      })
    ).subscribe({
      next:(response)=>{
        console.log(response)
        
      this.tasks=response
  console.log("tasks......")
      console.log(this.tasks)
      this.loader=false
      },
      error: (err)=>{
        this.loader=false
        
        
      }

    });
  }


  OpenCreateTaskForm(){
    this.showCreateTaskForm = true;
  }

  CloseCreateTaskForm(){
    this.showCreateTaskForm = false;
  }

  createTaskForm(taskDetails:Task){    //create task
  
    this.taskService.createTask(taskDetails).pipe(
      catchError(err=>{

        const errorObject={statusCode:err.status,errorMessage:err.message,errorDate:new Date()}

        this.logService.logError(errorObject)

        return throwError(()=>err)
      })
    ).subscribe({
      next:(response)=>{

        console.log(response)

      },
      error: (err)=>{
        this.loader=false
        this.setErrorMessage(err);

        
      }

    });

  }


  private setErrorMessage(error:HttpErrorResponse){
   this.errorMessage = error.message;
  this.loader = false;

  setTimeout(() => {
    this.errorMessage = '';
  }, 3000); // clear after 3 seconds


  
  }






  onClickUpdate(data:Task){

 this.showUpdateTaskForm=true

 this.tasksToEdit=data;


  }



CloseUpdateTaskForm(){
    this.showUpdateTaskForm = false;
  }


  update(taskDetails:Task){

    // console.log(taskDetails.id)

    // console.log(taskDetails)

    this.taskService.updateTask(taskDetails.id,taskDetails)
  }

  onClickDelete(task:Task){

    console.log(task)

    this.taskService.deleteTask(task.id)
  }


  onClickDetails(task:Task){

    this.showTaskDetails=true

    this.currentTask={...task}

  }

  clearTask(){

    console.log("onclick clearTask")

    this.taskService.deleteAllTask();
    
  }





  
}
