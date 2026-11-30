import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let auth: AuthService;
  let httpMock: HttpTestingController;

  function signInWithToken(token: string): void {
    auth.signIn('admin@townssquare.local', 'ChangeMe!123').subscribe();
    httpMock.expectOne('/api/auth/login').flush({ accessToken: token });
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    auth = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('The ticket submission carries the access token', () => {
    signInWithToken('token-123');

    http.post('/api/tickets', { subject: 'Printer', category: 1, description: 'Jammed' }).subscribe();

    const req = httpMock.expectOne('/api/tickets');
    expect(req.request.headers.get('Authorization')).toBe('Bearer token-123');
    req.flush({ id: 1, status: 'Open' });
  });

  it('adds no Authorization header while signed out', () => {
    http.post('/api/tickets', { subject: 'Printer', category: 1, description: 'Jammed' }).subscribe();

    const req = httpMock.expectOne('/api/tickets');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ id: 1, status: 'Open' });
  });

  it('The sign-in request carries no access token', () => {
    signInWithToken('token-123');

    auth.signIn('admin@townssquare.local', 'ChangeMe!123').subscribe();

    const req = httpMock.expectOne('/api/auth/login');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ accessToken: 'token-456' });
  });

  it('adds no Authorization header to other /api/auth/ URLs', () => {
    signInWithToken('token-123');

    http.post('/api/auth/password-reset', { email: 'admin@townssquare.local' }).subscribe();

    const req = httpMock.expectOne('/api/auth/password-reset');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });

  it('A request outside the API carries no access token', () => {
    signInWithToken('token-123');

    const urls = [
      'https://example.org/api/tickets',
      '//example.org/api/tickets',
      '/assets/config.json',
      '/apiary/tickets',
      'api/tickets',
    ];
    for (const url of urls) {
      http.get(url).subscribe();
      const req = httpMock.expectOne(url);
      expect(req.request.headers.has('Authorization'))
        .withContext(url)
        .toBeFalse();
      req.flush({});
    }
  });

  it('stops adding the header after sign-out', () => {
    signInWithToken('token-123');
    auth.signOut();

    http.post('/api/tickets', { subject: 'Printer', category: 1, description: 'Jammed' }).subscribe();

    const req = httpMock.expectOne('/api/tickets');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ id: 1, status: 'Open' });
  });
});
