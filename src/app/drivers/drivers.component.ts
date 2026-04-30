import { Component, OnInit } from '@angular/core';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-drivers',
  templateUrl: './drivers.component.html',
  styleUrls: ['./drivers.component.scss']
})
export class DriversComponent implements OnInit {
  drivers: any[] = [];
  loading = true;

  constructor(public f1Service: F1Service) {}

  ngOnInit() {
    this.f1Service.getCurrentDriverStandings().subscribe(data => {
      this.drivers = data.map((d: any) => {
        const teamColor = this.f1Service.getTeamColor(d.team);
        return {
          ...d,
          teamColorVar: teamColor,
          image: this.f1Service.getDriverImage(d.name)
        };
      });
      this.loading = false;
    });
  }
}
