import { Pipe, PipeTransform } from '@angular/core';

import { Student } from '../Models/Student';

@Pipe({
  name: 'customfilter',
  pure:false
})
export class CustomfilterPipe implements PipeTransform {
   

  transform(students:Student[],gender:string) {
  if(gender!='All'){
    return students.filter((stud)=>{
    return stud.gender==gender
   });
  }
  else{
    return students;
  }
  }

}
