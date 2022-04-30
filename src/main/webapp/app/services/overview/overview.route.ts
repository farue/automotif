import { Route } from '@angular/router';

import { OverviewComponent } from './overview.component';
import { UserRouteAccessService } from '../../core/auth/user-route-access.service';

export const OVERVIEW_ROUTE: Route = {
  path: '',
  component: OverviewComponent,
  data: {
    pageTitle: 'services-overview.title',
  },
  canActivate: [UserRouteAccessService],
};
