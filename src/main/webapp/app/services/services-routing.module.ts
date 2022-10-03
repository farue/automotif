import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ServicesComponent } from './services.component';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ServicesComponent,
        children: [
          {
            path: '',
            loadChildren: () => import('./overview/overview-routing.module').then(m => m.OverviewRoutingModule),
          },
          {
            path: 'washing',
            loadChildren: () => import('./washing/washing-routing.module').then(m => m.WashingRoutingModule),
          },
          {
            path: 'transactions',
            loadChildren: () => import('./transaction/transaction-routing.module').then(m => m.TransactionRoutingModule),
          },
          {
            path: 'internet',
            loadChildren: () => import('./internet/internet-routing.module').then(m => m.InternetRoutingModule),
          },
          {
            path: 'timesheet',
            loadChildren: () => import('./timesheet/route/timesheet-routing.module').then(m => m.TimesheetRoutingModule),
          },
        ],
      },
    ]),
  ],
  declarations: [ServicesComponent],
})
export class ServicesRoutingModule {}
