import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Ticket {
  id: number;
  subject: string;
  category: string;
  categoryLabel: string;
  status: string;
  statusLabel: string;
  submitterEmail: string | null;
  assignedTo: string | null;
  assignedDisplay: string | null;
  reportedAt: string;
  resolvedAt: string | null;
  summary: string | null;
}

@Component({
  selector: 'app-tickets',
  imports: [CommonModule, FormsModule],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class TicketsComponent implements OnInit {
  private http = inject(HttpClient);

  tickets: Ticket[] = [];
  loading = true;

  subject = '';
  category = 'Bug Report';
  description = '';
  submitting = false;
  submitMessage = '';

  categories = ['Bug Report', 'Feature Request', 'Access Issue', 'General Inquiry'];

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.loading = true;
    this.http.get<Ticket[]>('/api/tickets?recent=true').subscribe({
      next: (data) => { this.tickets = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  submitTicket(): void {
    if (!this.subject || !this.description) return;
    this.submitting = true;
    this.submitMessage = '';

    const categoryMap: Record<string, number> = {
      'Bug Report': 1, 'Feature Request': 2, 'Access Issue': 3, 'General Inquiry': 4
    };

    this.http.post<{ id: number; status: string }>('/api/tickets', {
      subject: this.subject,
      category: categoryMap[this.category] ?? 1,
      description: this.description
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.submitMessage = 'Ticket submitted successfully!';
        this.subject = '';
        this.description = '';
        this.loadTickets();
      },
      error: () => {
        this.submitting = false;
        this.submitMessage = 'Failed to submit ticket. Please try again.';
      }
    });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}