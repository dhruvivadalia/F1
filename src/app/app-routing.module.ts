import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DriversComponent } from './drivers/drivers.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { PredictionsComponent } from './predictions/predictions.component';
import { NewsComponent } from './news/news.component';
import { DriverDetailsComponent } from './driver-details/driver-details.component';
import { TrackDetailComponent } from './track-detail/track-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/drivers', pathMatch: 'full' },
  { path: 'driver/:id', component: DriverDetailsComponent },
  { path: 'drivers', component: DriversComponent },
  { path: 'schedule', component: ScheduleComponent },
  { path: 'schedule/:slug', component: TrackDetailComponent },
  { path: 'predictions', component: PredictionsComponent },
  { path: 'news', component: NewsComponent },
  { path: '**', redirectTo: '/drivers' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
