import { Route } from '@angular/router';

import { OverviewComponent } from './overview.component';

export const OVERVIEW_ROUTE: Route = {
  path: '',
  component: OverviewComponent,
  data: {
    pageTitle: 'services-overview.title',
  },
};
