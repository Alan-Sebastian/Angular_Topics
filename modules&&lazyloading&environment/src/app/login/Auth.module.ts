import { NgModule } from "@angular/core";
import { LoginComponent } from "./login.component";
import { SharedModule } from "../shared.module";
import { AuthRoutingModule } from "./Auth-routing.module";
import { BrowserModule } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";



@NgModule({

    declarations:[
        LoginComponent
    ],

    imports:[
        CommonModule,   
        SharedModule
    ],
    exports:[
        AuthRoutingModule
    ]
})

export class AuthModule{


}