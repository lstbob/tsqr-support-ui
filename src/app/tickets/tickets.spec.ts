import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TicketsComponent } from './tickets';
import { AuthService } from '../auth/auth.service';
import { authInterceptor } from '../auth/auth.interceptor';

describe('TicketsComponent', () => {
  let fixture: ComponentFixture<TicketsComponent>;
  let el: HTMLElement;
  let auth: AuthService;
  let httpMock: HttpTestingController;

  const isTicketPost = (r: { method: string; url: string }) =>
    r.method === 'POST' && r.url === '/api/tickets';

  function flushRecentTickets(): void {
    httpMock
      .match((r) => r.method === 'GET' && r.url.startsWith('/api/tickets'))
      .forEach((r) => r.flush([]));
  }

  async function render(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function button(text: string): HTMLButtonElement | undefined {
    return Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.trim() === text);
  }

  function fill(selector: string, value: string): void {
    const input = el.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | null;
    expect(input).withContext(selector).not.toBeNull();
    input!.value = value;
    input!.dispatchEvent(new Event('input'));
  }

  function signInForm(): { email: Element | null; password: Element | null; submit?: HTMLButtonElement } {
    return {
      email: el.querySelector('input[name="email"]'),
      password: el.querySelector('input[type="password"][name="password"]'),
      submit: button('Sign in'),
    };
  }

  function ticketForm(): { subject: Element | null; submit?: HTMLButtonElement } {
    return { subject: el.querySelector('input[name="subject"]'), submit: button('Submit Ticket') };
  }

  async function signInThroughForm(email: string, password: string, response: 'ok' | 401): Promise<void> {
    fill('input[name="email"]', email);
    fill('input[name="password"]', password);
    fixture.detectChanges();
    button('Sign in')!.click();
    fixture.detectChanges();

    const login = httpMock.expectOne('/api/auth/login');
    expect(login.request.method).toBe('POST');
    expect(login.request.body).toEqual({ email, password });
    if (response === 'ok') {
      login.flush({ accessToken: 'token-123' });
    } else {
      login.flush({ title: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    }
    await render();
  }

  async function submitTicketThroughForm(subject: string, description: string): Promise<void> {
    fill('input[name="subject"]', subject);
    fill('textarea[name="description"]', description);
    fixture.detectChanges();
    button('Submit Ticket')!.click();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsComponent],
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    fixture = TestBed.createComponent(TicketsComponent);
    el = fixture.nativeElement as HTMLElement;
    await render();
    flushRecentTickets();
    await render();
  });

  afterEach(() => {
    flushRecentTickets();
    httpMock.verify();
  });

  it('A visitor who is not signed in sees the sign-in form instead of the ticket form', () => {
    const signIn = signInForm();
    expect(signIn.email).not.toBeNull();
    expect(signIn.password).not.toBeNull();
    expect(signIn.submit).toBeDefined();

    const ticket = ticketForm();
    expect(ticket.subject).toBeNull();
    expect(ticket.submit).toBeUndefined();
    expect(el.querySelector('textarea[name="description"]')).toBeNull();
  });

  it('A visitor who is not signed in sees a link to the contact form', () => {
    expect(el.querySelector('a[href="/contact"]')).not.toBeNull();
  });

  it('No ticket is sent while signed out', () => {
    fixture.componentInstance.subject = 'Printer';
    fixture.componentInstance.description = 'Jammed';

    expect(auth.isSignedIn()).toBeFalse();

    fixture.componentInstance.submitTicket();

    expect(httpMock.match(isTicketPost).length).toBe(0);
  });

  it('A signed-in user sees the ticket form after a valid sign-in', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');

    expect(auth.isSignedIn()).toBeTrue();
    const ticket = ticketForm();
    expect(ticket.subject).not.toBeNull();
    expect(ticket.submit).toBeDefined();
    expect(signInForm().password).toBeNull();
  });

  it('A valid sign-in loads the recent tickets with the access token', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');

    const reload = httpMock.expectOne((r) => r.method === 'GET' && r.url === '/api/tickets?recent=true');
    expect(reload.request.headers.get('Authorization')).toBe('Bearer token-123');
    reload.flush([{ id: 1, subject: 'Printer', category: 'Bug Report', status: 'Open', reportedAt: '2026-12-07' }]);
    await render();

    expect(el.querySelectorAll('.ticket-item').length).toBe(1);
  });

  it('A sign-out clears the recent tickets', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');
    httpMock.expectOne((r) => r.method === 'GET' && r.url === '/api/tickets?recent=true')
      .flush([{ id: 1, subject: 'Printer', category: 'Bug Report', status: 'Open', reportedAt: '2026-12-07' }]);
    await render();

    fixture.componentInstance.signOut();
    await render();

    expect(el.querySelectorAll('.ticket-item').length).toBe(0);
  });

  it('The ticket submission carries the access token', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');

    await submitTicketThroughForm('Printer', 'Jammed');

    const req = httpMock.expectOne(isTicketPost);
    expect(req.request.headers.get('Authorization')).toBe('Bearer token-123');
    expect(req.request.body).toEqual({ subject: 'Printer', category: 1, description: 'Jammed' });
    req.flush({ id: 7, status: 'Open' });
    await render();

    expect(el.textContent).toContain('Ticket submitted successfully!');
    expect(auth.isSignedIn()).toBeTrue();
  });

  it('A rejected sign-in keeps the user signed out', async () => {
    await signInThroughForm('admin@townssquare.local', 'wrong', 401);

    expect(auth.isSignedIn()).toBeFalse();
    expect(el.textContent).toContain('Sign-in failed. Check your email and password.');
    expect(signInForm().password).not.toBeNull();
    expect(ticketForm().subject).toBeNull();
  });

  it('An expired session returns the user to the sign-in form', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');

    await submitTicketThroughForm('Printer', 'Jammed');

    const req = httpMock.expectOne(isTicketPost);
    expect(req.request.headers.get('Authorization')).toBe('Bearer token-123');
    req.flush({ title: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    await render();

    expect(auth.isSignedIn()).toBeFalse();
    expect(el.textContent).toContain('Your session ended. Please sign in again.');
    expect(signInForm().password).not.toBeNull();
    expect(ticketForm().subject).toBeNull();
    expect(el.textContent).not.toContain('Failed to submit ticket. Please try again.');
  });

  it('A server error on submit keeps the user signed in and shows the failure message', async () => {
    await signInThroughForm('admin@townssquare.local', 'ChangeMe!123', 'ok');

    await submitTicketThroughForm('Printer', 'Jammed');

    httpMock
      .expectOne(isTicketPost)
      .flush({ title: 'Server error' }, { status: 500, statusText: 'Internal Server Error' });
    await render();

    expect(auth.isSignedIn()).toBeTrue();
    expect(el.textContent).toContain('Failed to submit ticket. Please try again.');
    expect(ticketForm().subject).not.toBeNull();
  });
});
