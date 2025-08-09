import { HttpClient, HttpErrorResponse, HttpEventType, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Task } from '../Model/Task';
import { Observable,Subject,catchError,map, observeOn, tap, throwError } from 'rxjs';
import { LogService } from './log.service';

import { environment } from '../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class TaskService {


  http=inject(HttpClient);


  logService=inject(LogService)


  errorMessageSubject =new Subject<HttpErrorResponse>();


  private ApiUrl=environment.baseUrl;



  createTask(taskData:Task):Observable<any>{

    // const headers=new HttpHeaders({
    //   'Content-type':'application/json',
    //   'user':'Admin'
    // })
    let headers=new HttpHeaders()
    // headers.append('content-type','application/json')
      headers.set('content-type','application/json');

      // return this.http.post<Task>('https://angularsample-88bcb-default-rtdb.firebaseio.com/task.json?taskid=3&taskstatus=12',taskData,{ headers });

      // let queryParams=new HttpParams();

      // queryParams=queryParams.set('taskid',102);
      // queryParams=queryParams.set('taskStatus','completed')

    return this.http.post<Task>(`${this.ApiUrl}/task.json`,taskData,{ headers,observe:'events' }).pipe(tap(event=>{
      console.log(event)

      if(event.type==HttpEventType.Sent){

        console.log("create task request sent to server")

        alert("alert sent to server")
      }
      else if(event.type==HttpEventType.Response){
        console.log("response received successfully from the server")
      }
    }));
  
  }



  

  getTask() :Observable<Task[]> {

      const tasks: Task[] = [];  
 return this.http.get<{ [key: string]: Task }>
//  ,{observe:'response',responseType:'json'
 (`${this.ApiUrl}/task.json`).pipe(map(response=>{


//  console.log(response)

  for(let key in response ){

    // console.log(key)
    
      tasks.push({...response[key],id :key})
      // console.log("get tasks")
      // console.log(tasks)
     }
      return tasks;
 }));
}





updateTask(taskId:string,updatedTask:Task){

  this.http.put(`${this.ApiUrl}/task/${taskId}.json`,updatedTask).subscribe({
   
     next:(response)=>{

      },
      error: (err)=>{
      
        this.errorMessageSubject.next(err)

        
      }

    });

}


deleteTask(taskId:string){

   this.http.delete(`${this.ApiUrl}/task/${taskId}.json`).pipe(
        catchError(err=>{
  
          const errorObject={statusCode:err.status,errorMessage:err.message,errorDate:new Date()}
  
          this.logService.logError(errorObject)
  
          return throwError(()=>err)
        })
      )
     .subscribe({
      next:(response)=>{

        console.log(response)

      },
      error: (err)=>{
      
        this.errorMessageSubject.next(err)

    
      }

    });
}


deleteAllTask(){

  this.http.delete(`${this.ApiUrl}/task.json`).subscribe({next:(response)=>{

        console.log(response)

      },
      error: (err)=>{
      
        this.errorMessageSubject.next(err)

    
      }


  })

}










}
