import { Route } from '@angular/router';
import { InternetComponent } from './internet.component';
import { UserRouteAccessService } from '../../core/auth/user-route-access.service';

export const INTERNET_ROUTE: Route = {
  path: '',
  component: InternetComponent,
  data: {
    pageTitle: 'services-overview.internet.title',
  },
  canActivate: [UserRouteAccessService],
};
