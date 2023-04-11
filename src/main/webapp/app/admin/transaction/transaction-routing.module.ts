import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TransactionComponent } from './transaction.component';
import { TransactionModule } from './transaction.module';
import { TransactionBookComponent } from './transaction-book.component';
import { Authority } from '../../config/authority.constants';

@NgModule({
  imports: [
    TransactionModule,
    RouterModule.forChild([
      {
        path: '',
        component: TransactionBookComponent,
        data: {
          pageTitle: 'admin.teams.title',
          authorities: [Authority.VIEW_TRANSACTIONS],
        },
      },
      {
        path: ':transactionBookId/transactions',
        component: TransactionComponent,
        data: {
          pageTitle: 'admin.teams.title',
          authorities: [Authority.VIEW_TRANSACTIONS],
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class TransactionRoutingModule {}
