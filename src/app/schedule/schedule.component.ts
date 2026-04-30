import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss']
})
export class ScheduleComponent implements OnInit {
  schedule: any[] = [];
  upcomingRace: any = null;
  pastRaces: any[] = [];
  futureRaces: any[] = [];
  loading = true;
  countdown: { days: number; hours: number; minutes: number; seconds: number } = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  private countdownInterval: any;

  constructor(private f1Service: F1Service, private router: Router) {}

  ngOnInit() {
    this.f1Service.getCurrentSchedule().subscribe(data => {
      this.schedule = data;
      this.categoriseRaces();
      this.loading = false;
      if (this.upcomingRace) {
        this.startCountdown();
      }
    });
  }

  ngOnDestroy() {
    if (this.countdownInterval) { clearInterval(this.countdownInterval); }
  }

  categoriseRaces() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find the first race whose date is >= today
    let upcomingIndex = -1;
    for (let i = 0; i < this.schedule.length; i++) {
      const raceDate = new Date(this.schedule[i].date);
      if (raceDate >= today) {
        upcomingIndex = i;
        break;
      }
    }

    if (upcomingIndex === -1) {
      // All races are past — show the last race as upcoming
      upcomingIndex = this.schedule.length - 1;
    }

    this.upcomingRace = this.schedule[upcomingIndex];
    this.pastRaces = this.schedule.slice(0, upcomingIndex);
    this.futureRaces = this.schedule.slice(upcomingIndex + 1);
  }

  startCountdown() {
    const update = () => {
      const now = new Date().getTime();
      const raceTime = new Date(this.upcomingRace.date).getTime();
      const diff = raceTime - now;

      if (diff <= 0) {
        this.countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return;
      }

      this.countdown = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      };
    };

    update();
    this.countdownInterval = setInterval(update, 1000);
  }

  toSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  openTrack(race: any) {
    this.router.navigate(['/schedule', this.toSlug(race.name)]);
  }

  pad(n: number): string {
    return n < 10 ? '0' + n : '' + n;
  }
}
