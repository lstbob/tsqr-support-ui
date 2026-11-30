import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private token = signal<string | null>(null);

  readonly isSignedIn = computed(() => this.token() !== null);

  accessToken(): string | null {
    return this.token();
  }

  signIn(email: string, password: string): Observable<void> {
    return this.http.post<{ accessToken?: string }>('/api/auth/login', { email, password }).pipe(
      map((res) => {
        if (!res?.accessToken) throw new Error('No access token in the sign-in response');
        this.token.set(res.accessToken);
      })
    );
  }

  signOut(): void {
    this.token.set(null);
  }
}
