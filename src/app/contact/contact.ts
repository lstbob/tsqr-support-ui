import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface CommunityOption {
  id: number;
  name: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent implements OnInit {
  private http = inject(HttpClient);

  communities: CommunityOption[] = [];
  communityId: number | null = null;
  name = '';
  email = '';
  message = '';
  submitting = false;
  submitMessage = '';

  ngOnInit(): void {
    this.http.get<{ items: CommunityOption[] }>('/api/communities?page=1&pageSize=100').subscribe({
      next: (res) => { this.communities = res?.items ?? []; },
      error: () => { this.communities = []; }
    });
  }

  submitContact(): void {
    if (!this.communityId || !this.name || !this.email || !this.message) return;
    this.submitting = true;
    this.submitMessage = '';

    this.http.post<{ messageId: number; ticketId: number }>('/api/contact', {
      name: this.name,
      email: this.email,
      message: this.message,
      communityId: this.communityId
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.submitMessage = 'Message sent! Ticket #' + ' created. We\'ll respond within 4 hours.';
        this.name = '';
        this.email = '';
        this.message = '';
      },
      error: () => {
        this.submitting = false;
        this.submitMessage = 'Failed to send message. Please try again.';
      }
    });
  }
}
