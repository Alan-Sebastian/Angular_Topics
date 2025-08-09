import { Component,signal,Signal,computed, OnInit, effect} from '@angular/core';

@Component({
  selector: 'app-signals',
  templateUrl: './signals.component.html',
  styleUrls: ['./signals.component.css']
})
export class SignalsComponent implements OnInit{


  counter=signal(0);

  // message: string[] = [];

  message=signal<string[]>([]);

 
   computeValue=computed(()=>this.counter()*2)


   constructor(){
      
  effect(()=>{
   console.log("hello"+this.counter())
  })

   }


ngOnInit(): void {


  
}
   


  increment(){
    // this.counter++;
  this.counter.update(value=>value+1);
  // this.counter.set(this.counter()+1)
    // this.message.push('Current counter value is: ' + this.counter());
    this.message.mutate(msg=>
      msg.push('Current counter value is: ' + this.counter())
    )
  }

  decrement(){
    // this.counter--;
    this.counter.update(value=>
    {
    if(value>0){
    return value-1
      }
    return value;
    }
  )
    
    this.message.mutate(msg=>
      msg.pop()
    );
  }
}
