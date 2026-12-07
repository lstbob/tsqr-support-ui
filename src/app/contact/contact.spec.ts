import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ContactComponent } from './contact';

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let el: HTMLElement;
  let httpMock: HttpTestingController;

  const isContactPost = (r: { method: string; url: string }) =>
    r.method === 'POST' && r.url === '/api/contact';

  async function render(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function fill(selector: string, value: string): void {
    const input = el.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function selectCommunity(index: number): void {
    const select = el.querySelector('select[name="communityId"]') as HTMLSelectElement;
    select.selectedIndex = index;
    select.dispatchEvent(new Event('change'));
  }

  function send(): void {
    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(ContactComponent);
    el = fixture.nativeElement;
    httpMock = TestBed.inject(HttpTestingController);
    await render();
    httpMock.expectOne('/api/communities?page=1&pageSize=100').flush({
      items: [{ id: 7, name: 'Sofia Community Center' }],
      totalCount: 1,
      page: 1,
      pageSize: 100,
    });
    await render();
  });

  afterEach(() => httpMock.verify());

  it('lists the communities in the Community field', () => {
    const options = Array.from(el.querySelectorAll('select[name="communityId"] option'));
    expect(options.map((o) => o.textContent?.trim())).toContain('Sofia Community Center');
  });

  it('sends the selected community with the message', async () => {
    selectCommunity(1);
    fill('input[name="name"]', 'Visitor');
    fill('input[name="email"]', 'visitor@example.org');
    fill('textarea[name="message"]', 'Please call me back.');
    await render();

    send();

    const req = httpMock.expectOne(isContactPost);
    expect(req.request.body.communityId).toBe(7);
    req.flush({ messageId: 1, ticketId: 2 });
  });

  it('does not send the message without a community', async () => {
    fill('input[name="name"]', 'Visitor');
    fill('input[name="email"]', 'visitor@example.org');
    fill('textarea[name="message"]', 'Please call me back.');
    await render();

    send();

    httpMock.expectNone(isContactPost);
  });
});
