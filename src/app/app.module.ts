import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { PassengerCountComponent } from './shared/component/passenger-count/passenger-count.component';
import { PassengerDashboardComponent } from './shared/component/passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './shared/component/passenger-card/passenger-card.component';
import { PassengerModule } from './shared/component/passenger.module';

@NgModule({
  declarations: [
    AppComponent,
    GetConfirmComponent,
    PassengerCountComponent,
    PassengerDashboardComponent,
    PassengerCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PassengerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
