import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-style',
  imports: [CommonModule],
  // standalone: true,
  templateUrl: './ng-style.component.html',
  styleUrl: './ng-style.component.css'
})
export class NgStyleComponent {

  divStyle={
    backgroundColor: 'red',
    color: 'black',
    padding: '10px'
  };

  onchange(color:string){
    this.divStyle.backgroundColor=color;
  }
  

}
