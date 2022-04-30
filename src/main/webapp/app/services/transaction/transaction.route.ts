import { Route } from '@angular/router';

import { TransactionComponent } from './transaction.component';
import { UserRouteAccessService } from '../../core/auth/user-route-access.service';

export const TRANSACTION_ROUTE: Route = {
  path: '',
  component: TransactionComponent,
  data: {
    pageTitle: 'services-overview.transactions.title',
  },
  canActivate: [UserRouteAccessService],
};
