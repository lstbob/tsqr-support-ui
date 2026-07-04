import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface AppItem {
  id: number;
  name: string;
  description: string;
  status: string;
}

@Component({
  selector: 'app-apps',
  imports: [CommonModule],
  templateUrl: './apps.html',
  styleUrl: './apps.css'
})
export class AppsComponent implements OnInit {
  private http = inject(HttpClient);
  apps: AppItem[] = [];
  loading = true;

  ngOnInit(): void {
    this.http.get<AppItem[]>('/api/apps').subscribe({
      next: (data) => { this.apps = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}