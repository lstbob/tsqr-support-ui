import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  private http = inject(HttpClient);

  name = '';
  email = '';
  message = '';
  submitting = false;
  submitMessage = '';

  submitContact(): void {
    if (!this.name || !this.email || !this.message) return;
    this.submitting = true;
    this.submitMessage = '';

    this.http.post<{ messageId: number; ticketId: number }>('/api/contact', {
      name: this.name,
      email: this.email,
      message: this.message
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