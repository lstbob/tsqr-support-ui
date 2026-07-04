import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface ServiceStatus {
  id: number;
  name: string;
  state: string;
  stateLabel: string;
  uptimePercent30d: number;
  summary: string | null;
  displayLine: string;
}

interface Incident {
  id: number;
  occurredOn: string;
  serviceName: string;
  durationMinutes: number;
  status: string;
  statusLabel: string;
}

@Component({
  selector: 'app-uptime',
  imports: [CommonModule],
  templateUrl: './uptime.html',
  styleUrl: './uptime.css'
})
export class UptimeComponent implements OnInit {
  private http = inject(HttpClient);
  services: ServiceStatus[] = [];
  incidents: Incident[] = [];
  loading = true;

  ngOnInit(): void {
    this.http.get<ServiceStatus[]>('/api/uptime/services').subscribe({
      next: (data) => { this.services = data; },
      error: () => {}
    });
    this.http.get<Incident[]>('/api/uptime/incidents').subscribe({
      next: (data) => { this.incidents = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  formatDate(date: string): string {
    return new Date(date).toISOString().split('T')[0];
  }
}