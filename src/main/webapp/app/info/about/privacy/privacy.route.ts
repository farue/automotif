import { Route } from '@angular/router';
import { PrivacyComponent } from './privacy.component';

export const PRIVACY_ROUTE: Route = {
  path: 'privacy',
  component: PrivacyComponent,
  data: {
    authorities: [],
    pageTitle: 'about.privacy.title',
  },
};
