import { Route } from '@angular/router';

import { WashingComponent } from 'app/services/washing/washing.component';
import { UserRouteAccessService } from '../../core/auth/user-route-access.service';

export const WASHING_ROUTE: Route = {
  path: '',
  component: WashingComponent,
  data: {
    pageTitle: 'services-overview.washing-system.title',
  },
  canActivate: [UserRouteAccessService],
};
