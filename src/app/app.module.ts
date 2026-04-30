import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DriversComponent } from './drivers/drivers.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { PredictionsComponent } from './predictions/predictions.component';
import { NewsComponent } from './news/news.component';
import { DriverDetailsComponent } from './driver-details/driver-details.component';
import { TrackDetailComponent } from './track-detail/track-detail.component';
import { CircuitSpritePipe } from './track-detail/circuit-sprite.pipe';

@NgModule({
  declarations: [
    AppComponent,
    DriversComponent,
    ScheduleComponent,
    PredictionsComponent,
    NewsComponent,
    DriverDetailsComponent,
    TrackDetailComponent,
    CircuitSpritePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
