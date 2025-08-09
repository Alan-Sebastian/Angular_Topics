import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

  placeholder='Enter your First Name';
  age:number=22;
  name='Alan Sebastian'
  city:string="";

  submit(){
    alert("name submited successfully");
  }

  oncitychange(){
    alert("city changed successfully")
  }
}
