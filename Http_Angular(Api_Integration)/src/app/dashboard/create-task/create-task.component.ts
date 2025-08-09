
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { NgForm } from '@angular/forms';

import { Task } from 'src/app/Model/Task';
import { TaskService } from 'src/app/Services/task.service';

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.component.html',
  styleUrls: ['./create-task.component.css']
})
export class CreateTaskComponent {


  taskService=inject(TaskService)

  @Output()
  CloseForm: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Output()
  taskForm:EventEmitter<any>=new EventEmitter<any>();




  OnCloseForm(){
    this.CloseForm.emit(false);
  }

  createTask(form:NgForm){

    // console.log(form)
    this.taskForm.emit(form.value);

    

    this.OnCloseForm();

  }
}
