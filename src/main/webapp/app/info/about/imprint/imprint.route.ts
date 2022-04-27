import { Route } from '@angular/router';
import { ImprintComponent } from './imprint.component';

export const IMPRINT_ROUTE: Route = {
  path: 'impressum',
  component: ImprintComponent,
  data: {
    authorities: [],
    pageTitle: 'about.impressum.title',
  },
};
