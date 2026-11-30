import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { authInterceptor } from './auth.interceptor';

describe('AuthService', () => {
  let auth: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
    });
    auth = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('starts signed out', () => {
    expect(auth.isSignedIn()).toBeFalse();
    expect(auth.accessToken()).toBeNull();
  });

  it('signIn posts the email and password to /api/auth/login and stores the access token', () => {
    let completed = false;
    auth.signIn('admin@townssquare.local', 'ChangeMe!123').subscribe({ complete: () => (completed = true) });

    const req = httpMock.expectOne('/api/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'admin@townssquare.local', password: 'ChangeMe!123' });
    req.flush({ accessToken: 'token-123' });

    expect(completed).toBeTrue();
    expect(auth.isSignedIn()).toBeTrue();
    expect(auth.accessToken()).toBe('token-123');
  });

  it('A rejected sign-in keeps the user signed out', () => {
    let failed = false;
    auth.signIn('admin@townssquare.local', 'wrong').subscribe({ error: () => (failed = true) });

    httpMock
      .expectOne('/api/auth/login')
      .flush({ title: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });

    expect(failed).toBeTrue();
    expect(auth.isSignedIn()).toBeFalse();
    expect(auth.accessToken()).toBeNull();
  });

  it('signIn fails and stays signed out when the response has no access token', () => {
    let failed = false;
    auth.signIn('admin@townssquare.local', 'ChangeMe!123').subscribe({ error: () => (failed = true) });

    httpMock.expectOne('/api/auth/login').flush({});

    expect(failed).toBeTrue();
    expect(auth.isSignedIn()).toBeFalse();
    expect(auth.accessToken()).toBeNull();
  });

  it('signOut clears the access token', () => {
    auth.signIn('admin@townssquare.local', 'ChangeMe!123').subscribe();
    httpMock.expectOne('/api/auth/login').flush({ accessToken: 'token-123' });
    expect(auth.isSignedIn()).toBeTrue();

    auth.signOut();

    expect(auth.isSignedIn()).toBeFalse();
    expect(auth.accessToken()).toBeNull();
  });
});
