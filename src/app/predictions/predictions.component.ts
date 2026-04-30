import { Component, OnInit } from '@angular/core';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-predictions',
  templateUrl: './predictions.component.html',
  styleUrls: ['./predictions.component.scss']
})
export class PredictionsComponent implements OnInit {
  predictions: any[] = [];
  wdcPrediction: any = null;
  drivers: any[] = [];
  userVote: string | null = null;
  pollResults: { [key: string]: number } = {};
  loading = true;

  constructor(private f1Service: F1Service) { }

  ngOnInit() {
    this.f1Service.getCurrentDriverStandings().subscribe(standings => {
      this.drivers = standings.slice(0, 22); // Top 10 as candidates
      this.generateInitialPollResults();

      this.f1Service.getPredictions(standings).subscribe(preds => {
        this.predictions = preds.slice(0, 3);

        if (this.predictions.length >= 2) {
          this.wdcPrediction = {
            champion: this.predictions[0].name,
            probability: this.predictions[0].probability,
            runnerUp: this.predictions[1].name,
            runnerUpProb: this.predictions[1].probability
          };
        }
        this.loading = false;
      });
    });
  }

  generateInitialPollResults() {
    this.drivers.forEach(d => {
      this.pollResults[d.name] = Math.floor(Math.random() * 500) + 100;
    });
  }

  castVote(driverName: string) {
    if (this.userVote) return;
    this.userVote = driverName;
    this.pollResults[driverName]++;
  }

  getPollPercentage(driverName: string): number {
    const total = Object.values(this.pollResults).reduce((a, b) => a + b, 0);
    return total > 0 ? Math.round((this.pollResults[driverName] / total) * 100) : 0;
  }
}
