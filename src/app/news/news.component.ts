import { Component, OnInit } from '@angular/core';
import { F1Service } from '../f1.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent implements OnInit {
  news: any[] = [];
  loading = true;

  constructor(private f1Service: F1Service) {}

  ngOnInit() {
    this.f1Service.getNews().subscribe(data => {
      this.news = data;
      this.loading = false;
    });
  }
}
