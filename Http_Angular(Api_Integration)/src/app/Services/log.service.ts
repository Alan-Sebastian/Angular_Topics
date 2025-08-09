import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LogService {

  
  http=inject(HttpClient);

  
logError(error:any){

  console.log(error)

this.http.post('https://angularsample-88bcb-default-rtdb.firebaseio.com/task.json',error).subscribe((response)=>{
  console.log(response)
});

}





}
