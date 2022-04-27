import { Route } from '@angular/router';

import { TermsComponent } from './terms.component';

export const TERMS_ROUTE: Route = {
  path: 'terms',
  component: TermsComponent,
  data: {
    authorities: [],
    pageTitle: 'about.terms.title',
  },
};
