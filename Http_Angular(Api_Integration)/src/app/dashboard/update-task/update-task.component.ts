import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Task } from 'src/app/Model/Task';
import { TaskService } from 'src/app/Services/task.service';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrls: ['./update-task.component.css']
})
export class UpdateTaskComponent implements OnInit {


  taskService=inject(TaskService)
  
    @Output()
    CloseForm: EventEmitter<boolean> = new EventEmitter<boolean>();

    @Input()
    selectedTask!:Task


    ngOnInit(): void {

    this.selectedTask;
  
    }



  
     @Output()
    updateTaskForm:EventEmitter<any>=new EventEmitter<any>();

    Update(Form:NgForm){
      this.updateTaskForm.emit(Form.value);
      this.CloseForm.emit(false)
    }
  
  
  
  
    OnCloseForm(){
      this.CloseForm.emit(false);
    }
  
    
}
