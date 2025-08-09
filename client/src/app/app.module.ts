import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { PhoneService } from './customer/services/phoneService';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './framework/services/authInterceptorService';

@NgModule({
    declarations: [],
    imports: [
        BrowserModule,
        FormsModule,        
    ],
    exports: [],
    providers: [{
        provide: HTTP_INTERCEPTORS,
        useClass: AuthInterceptor,
        multi: true
    }],
    bootstrap: [],
})

export class AppModule { }