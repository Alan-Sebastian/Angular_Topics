import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-class',
  imports: [CommonModule,FormsModule],
  templateUrl: './ng-class.component.html',
  styleUrl: './ng-class.component.css'
})
export class NgClassComponent {

  displayColor:string="bg-success";

  // ngStyle:string="width:200px;background-color:blue;height:300px;";

  success(color:string){
    this.displayColor=color;
  }

  danger(color:string){
    this.displayColor=color;
  }

}
