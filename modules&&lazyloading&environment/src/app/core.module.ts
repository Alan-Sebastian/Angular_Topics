import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { NgModule } from "@angular/core";
import { LoggingInterceptorService } from "./Services/logging-interceptor.servive";
import { AuthInterceptorService } from "./Services/auth-interceptor.service";
import { BrowserModule } from "@angular/platform-browser";


@NgModule({
    //   imports:[
    //      BrowserModule
    //     ],
    providers:[
    {provide:HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: LoggingInterceptorService, multi: true}
    ]

})
export class CoreModule{

}