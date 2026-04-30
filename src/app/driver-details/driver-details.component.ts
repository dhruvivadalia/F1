import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-driver-details',
  templateUrl: './driver-details.component.html',
  styleUrls: ['./driver-details.component.scss']
})
export class DriverDetailsComponent implements OnInit {
  driverId: string = '';
  fullDetails: any;
  standingDetails: any;
  loading: boolean = true;
  avatarSvg: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public f1Service: F1Service
  ) { }

  ngOnInit() {
    this.driverId = this.route.snapshot.paramMap.get('id') || '';
    if (!this.driverId) {
      this.router.navigate(['/drivers']);
      return;
    }

    this.f1Service.getDriverDetails(this.driverId).subscribe(info => {
      this.fullDetails = info;
      this.checkLoadStatus();
    }, () => {
      this.fullDetails = null;
      this.checkLoadStatus();
    });

    this.f1Service.getCurrentDriverStandings().subscribe(standings => {
      this.standingDetails = standings.find(d => d.id === this.driverId);
      if (this.standingDetails) {
        this.avatarSvg = this.f1Service.getDriverImage(this.standingDetails.name);
      } else if (this.fullDetails) {
        this.avatarSvg = this.f1Service.getDriverImage(this.fullDetails.givenName + ' ' + this.fullDetails.familyName);
      }
      this.checkLoadStatus();
    });
  }

  checkLoadStatus() {
    if (this.fullDetails !== undefined && this.standingDetails !== undefined) {
      this.loading = false;
    }
  }
}
