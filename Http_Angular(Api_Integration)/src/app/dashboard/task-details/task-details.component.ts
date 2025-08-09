import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Task } from 'src/app/Model/Task';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css']
})
export class TaskDetailsComponent implements OnInit {

  @Output()
    CloseForm: EventEmitter<boolean> = new EventEmitter<boolean>();

    @Input()
      SelectedTask:Task




      ngOnInit(): void {
        console.log(this.SelectedTask)
      }



    OnClickCloseUpdate(){
      this.CloseForm.emit(false);
    }
  

}
