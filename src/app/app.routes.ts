import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing';
import { AppsComponent } from './apps/apps';
import { UptimeComponent } from './uptime/uptime';
import { TicketsComponent } from './tickets/tickets';
import { AboutUsComponent } from './about-us/about-us';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'apps', component: AppsComponent },
  { path: 'uptime', component: UptimeComponent },
  { path: 'tickets', component: TicketsComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact', component: ContactComponent },
];
