import { Injectable, inject } from "@angular/core";
import { HttpClient, HttpHeaders, HttpErrorResponse, HttpParams, HttpEventType } from '@angular/common/http';
import { Task } from "../Model/Task";
import { map, catchError, tap, take, switchMap, exhaustMap } from 'rxjs/operators';
import { Observable, Subject, throwError } from 'rxjs';
import { AuthService } from "./Auth.Service";
import { User } from "../Model/User";
import { environment } from "../environments/environment.prod";

@Injectable({
    providedIn: 'root'
})
export class TaskService{
    http: HttpClient = inject(HttpClient);
    loggingService = inject(AuthService);
    errorSubject = new Subject<HttpErrorResponse>();

    CreateTask(task: Task){
        this.http.post<{name: string}>(
             `${environment.apis.tasks.url}`, 
            task
            )
            .pipe(catchError((err) => {
                //Write the logic to log errors
                const errorObj = {statusCode: err.status, errorMessage: err.message, datetime: new Date()}
                this.loggingService.logError(errorObj);
                return throwError(() => err);
            }))
            .subscribe({error: (err) => {
                this.errorSubject.next(err);
            },
            next:(res)=>{
                console.log(res)
            }
        });
    }

    DeleteTask(id: string | undefined){
        this.http.delete( `${environment.apis.tasks.idUrl}` +id+'.json')
        .pipe(catchError((err) => {
            //Write the logic to log errors
            console.log(err.message)
            const errorObj = {statusCode: err.status, errorMessage: err.message, datetime: new Date()}
            this.loggingService.logError(errorObj);
            return throwError(() => err);
        }))
        .subscribe({error: (err) => {
            this.errorSubject.next(err);
        }});
    }

    DeleteAllTasks(){
        this.http.delete( `${environment.apis.tasks.url}`, {observe: 'events', responseType: 'json'})
        .pipe(tap((event) => {
            console.log(event);
            if(event.type === HttpEventType.Sent){

            }
        }), catchError((err) => {
            //Write the logic to log errors
            const errorObj = {statusCode: err.status, errorMessage: err.message, datetime: new Date()}
            this.loggingService.logError(errorObj);
            return throwError(() => err);
        }))
        .subscribe({error: (err) => {
            this.errorSubject.next(err);
        }})
    }

    GetAlltasks(){
  
            return this.http.get<{[key: string]: Task}>(         
            `${environment.apis.tasks.url}`
            ).pipe(map((response) => {
            let tasks = [];
            for(let key in response){
            if(response.hasOwnProperty(key)){
            tasks.push({...response[key], id: key});
                }              
                }
                return tasks;
            }), catchError((err) => {
                //Write the logic to log errors
                const errorObj = {statusCode: err.status, errorMessage: err.message, datetime: new Date()}
                this.loggingService.logError(errorObj);
                return throwError(() => err);
            }));
    

    }


    UpdateTask(id: string | undefined, data: Task){
        this.http.put( `${environment.apis.tasks.idUrl}`+id+'.json', data)
        .pipe(catchError((err) => {
            //Write the logic to log errors
            const errorObj = {statusCode: err.status, errorMessage: err.message, datetime: new Date()}
            this.loggingService.logError(errorObj);
            return throwError(() => err);
        }))
        .subscribe({error: (err) => {
            this.errorSubject.next(err);
        }});
    }

    getTaskDetails(id: string | undefined){
        return this.http.get(`${environment.apis.tasks.idUrl}`+id+'.json')
        .pipe(map((response) => {
            console.log(response)
            let task = {};
            task = {...response, id: id}
            return task;
        }))
    }
}