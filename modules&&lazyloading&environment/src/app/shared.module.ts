import { NgModule } from "@angular/core";
import { LoaderComponent } from "./utility/loader/loader.component";

import { FormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { RouteModule } from "./route.module";
import { SnackbarComponent } from "./utility/snackbar/snackbar.component";

@NgModule({

    declarations:[
        LoaderComponent,
        SnackbarComponent
    ],
    imports:[
    FormsModule,
    // HttpClientModule,
    // RouteModule
    ],
    exports:[
    LoaderComponent, 
    SnackbarComponent,
    FormsModule
    
    ]
})

export class SharedModule{

}