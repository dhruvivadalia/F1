import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-track-detail',
  templateUrl: './track-detail.component.html',
  styleUrls: ['./track-detail.component.scss']
})
export class TrackDetailComponent implements OnInit {
  slug: string = '';
  race: any = null;
  trackInfo: any = null;
  topWinners: any[] = [];
  loading = true;
  winnersLoading = true;
  raceWinner: any = null;
  winnerLoading = false;

  // Static circuit data map
  private circuitData: { [key: string]: any } = {
    bahrain: { length: '5.412 km', turns: 15, record: '1:31.447 — P. de la Rosa (2005)', laps: 57 },
    jeddah: { length: '6.174 km', turns: 27, record: '1:28.583 — L. Hamilton (2021)', laps: 50 },
    albert_park: { length: '5.278 km', turns: 16, record: '1:20.235 — C. Leclerc (2022)', laps: 58 },
    baku: { length: '6.003 km', turns: 20, record: '1:43.009 — C. Leclerc (2019)', laps: 51 },
    miami: { length: '5.412 km', turns: 19, record: '1:29.708 — M. Verstappen (2023)', laps: 57 },
    imola: { length: '4.909 km', turns: 19, record: '1:15.484 — M. Verstappen (2022)', laps: 63 },
    monaco: { length: '3.337 km', turns: 19, record: '1:12.909 — L. Hamilton (2021)', laps: 78 },
    catalunya: { length: '4.675 km', turns: 16, record: '1:18.441 — M. Verstappen (2021)', laps: 66 },
    villeneuve: { length: '4.361 km', turns: 14, record: '1:13.078 — V. Bottas (2019)', laps: 70 },
    red_bull_ring: { length: '4.318 km', turns: 10, record: '1:05.619 — C. Leclerc (2020)', laps: 71 },
    silverstone: { length: '5.891 km', turns: 18, record: '1:27.097 — M. Hamilton (2020)', laps: 52 },
    hungaroring: { length: '4.381 km', turns: 14, record: '1:16.627 — L. Hamilton (2020)', laps: 70 },
    spa: { length: '7.004 km', turns: 19, record: '1:41.252 — V. Bottas (2018)', laps: 44 },
    zandvoort: { length: '4.259 km', turns: 14, record: '1:11.097 — M. Verstappen (2021)', laps: 72 },
    monza: { length: '5.793 km', turns: 11, record: '1:21.046 — R. Barrichello (2004)', laps: 53 },
    marina_bay: { length: '4.940 km', turns: 23, record: '1:35.867 — K. Räikkönen (2018)', laps: 61 },
    suzuka: { length: '5.807 km', turns: 18, record: '1:30.983 — L. Hamilton (2019)', laps: 53 },
    losail: { length: '5.380 km', turns: 16, record: '1:23.196 — M. Verstappen (2023)', laps: 57 },
    americas: { length: '5.513 km', turns: 20, record: '1:36.169 — C. Leclerc (2019)', laps: 56 },
    rodriguez: { length: '4.304 km', turns: 17, record: '1:17.774 — V. Bottas (2021)', laps: 71 },
    interlagos: { length: '4.309 km', turns: 15, record: '1:10.540 — R. Schumacher (2004)', laps: 71 },
    vegas: { length: '6.201 km', turns: 17, record: '1:35.490 — C. Sainz (2023)', laps: 50 },
    yas_marina: { length: '5.281 km', turns: 16, record: '1:26.103 — J. Button (2009)', laps: 58 },
    shanghai: { length: '5.451 km', turns: 16, record: '1:32.238 — M. Schumacher (2004)', laps: 56 }
  };

  private trackImgMap: { [key: string]: string } = {
    bahrain: 'Bahrain', jeddah: 'Saudi-Arabia', albert_park: 'Australia', baku: 'Baku', miami: 'Miami',
    imola: 'Emilia-Romagna', monaco: 'Monaco', catalunya: 'Spain', villeneuve: 'Canada',
    red_bull_ring: 'Austria', silverstone: 'Great-Britain', hungaroring: 'Hungary', spa: 'Belgium',
    zandvoort: 'Netherlands', monza: 'Italy', marina_bay: 'Singapore', suzuka: 'Japan',
    losail: 'Qatar', americas: 'USA', rodriguez: 'Mexico', interlagos: 'Brazil',
    vegas: 'Las-Vegas', yas_marina: 'Abu-Dhabi', shanghai: 'China'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public f1Service: F1Service
  ) { }

  ngOnInit() {
    this.slug = this.route.snapshot.paramMap.get('slug') || '';
    this.f1Service.getCurrentSchedule().subscribe(schedule => {
      this.race = schedule.find(r => this.toSlug(r.name) === this.slug) || null;
      this.loading = false;

      if (this.race) {
        const cid = this.race.circuitId;
        this.trackInfo = this.circuitData[cid] || null;

        this.f1Service.getCircuitResults(cid).subscribe(winners => {
          this.topWinners = winners;
          this.winnersLoading = false;
        }, () => { this.winnersLoading = false; });

        // Always try to fetch the winner if the race exists. 
        // The API will return null if the race hasn't happened yet.
        this.winnerLoading = true;
        this.f1Service.getRaceResult('current', this.race.round).subscribe(winner => {
          this.raceWinner = winner;
          this.winnerLoading = false;
        }, () => { this.winnerLoading = false; });
      } else {
        this.winnersLoading = false;
      }
    }, () => {
      this.loading = false;
      this.winnersLoading = false;
    });
  }

  toSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  getTrackImage(circuitId: string): string {
    const key = this.trackImgMap[circuitId] || 'Bahrain';
    return `https://media.formula1.com/image/upload/f_auto,c_limit,w_1440,q_auto/f_auto/q_auto/fom-website/2018-by-country/${key}-carbon.png`;
  }

  goBack() {
    this.router.navigate(['/schedule']);
  }

  getRankIcon(index: number): string {
    return ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'][index] || String(index + 1);
  }
}
