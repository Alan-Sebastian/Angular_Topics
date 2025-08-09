import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent{

  fName:string='';
  lName:string='';
  dob:string='';
  emailAddress:string;
  userName:string;
  city:string;
  country:string;
  region:string;
  postal:string;
  agreement:boolean;

  genderList=[
    {id:1,value:'male',display:'Male'},
    {id:2,value:'female',display:'Female'},
    {id:3,value:'other',display:'Other'}
  ]


  submitUserDetails(data:NgForm){
    this.fName=data.value.fullName.fname;
    this.lName=data.value.fullName.lname;
    this.dob=data.value.dob;
    this.userName=data.value.uname;
    this.emailAddress=data.value.email;
    this.country=data.value.postal;
    this.city=data.value.city;
    this.region=data.value.region;
    this.postal=data.value.postal;
    this.agreement=data.form.value.terms
    
     data.reset();
  }

  success(status:boolean){

    console.log(status)

    if(status){
      alert("Form submitted Successfully")
    }
    else{
      alert("Please Fill the Details")
    }
  }

  generateUserName(form:NgForm){

    this.fName=form.value.fullName.fname;
    this.lName=form.value.fullName.lname;
    this.dob=form.value.dob;

    
    if(this.fName.length>=3 && this.lName.length>=3 && this.dob!=undefined)
    {

      const date=new Date(this.dob)
      
      this.userName=this.fName.slice(0,1)+this.lName.slice(0,1)+date.getFullYear();

      console.log(this.fName)

          // form.setValue({
          //   'fullName':{
          //     'fname':form.value.fullName.fname,
          //    'lname':form.value.fullName.lname
          //   },         
          //    'dob':form.value.dob,
          //    'phonenumber':form.value.phonenumber,
          //    'email':form.value.email,
          //    'address':{
          //     'city':form.value.address.city,
          //     'street':form.value.address.street,
          //     'country':form.value.address.country,
          //     'streetaddress2':form.value.address.streetaddress2,
          //     'region':form.value.address.region,
          //     'pincode':form.value.address.pincode
          //    },
          //   'uname':this.userName,
          //   'gender':form.value.gender
          // })  

          //patch value

          form.form.patchValue({
            'uname':this.userName
          })
    }
    else{
      alert("Please provide Full Name and Date of Birth")
    }

 

  }
}
