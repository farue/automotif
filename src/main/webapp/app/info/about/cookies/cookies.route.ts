import { Route } from '@angular/router';
import { CookiesComponent } from './cookies.component';

export const COOKIES_ROUTE: Route = {
  path: 'cookies',
  component: CookiesComponent,
  data: {
    authorities: [],
    pageTitle: 'about.cookies.title',
  },
};
