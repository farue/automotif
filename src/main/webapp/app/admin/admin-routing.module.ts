import { RouterModule } from '@angular/router';

import { NgModule } from '@angular/core';
import { Authority } from '../config/authority.constants';
import { UserRouteAccessService } from '../core/auth/user-route-access.service';
import { AdministrationComponent } from './administration/administration.component';
import { AdministrationModule } from './administration/administration.module';

@NgModule({
  imports: [
    AdministrationModule,
    RouterModule.forChild([
      {
        path: '',
        component: AdministrationComponent,
        data: {
          authorities: [Authority.ADMIN],
        },
        canActivate: [UserRouteAccessService],
        // redirectTo: 'members',
        // pathMatch: 'full',
        children: [
          {
            path: 'members',
            loadChildren: () => import('./members/members-routing.module').then(m => m.MembersRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          {
            path: 'teams',
            loadChildren: () => import('./teams/teams-routing.module').then(m => m.TeamsRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          {
            path: 'timesheets',
            loadChildren: () => import('./timesheet/timesheet-routing.module').then(m => m.TimesheetRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          // user verification
          {
            path: 'verification',
            loadChildren: () => import('./verification/verification-routing.module').then(m => m.VerificationRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },

          {
            path: 'projects',
            loadChildren: () => import('./project/project-routing.module').then(m => m.ProjectRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          {
            path: 'tasks',
            loadChildren: () => import('./tasks/task-routing.module').then(m => m.TaskRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          {
            path: 'compensation',
            loadChildren: () => import('./compensation/compensation-routing.module').then(m => m.CompensationRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
          {
            path: 'transaction-books',
            loadChildren: () => import('./transaction/transaction-routing.module').then(m => m.TransactionRoutingModule),
            data: {
              authorities: [Authority.ADMIN],
            },
            canActivate: [UserRouteAccessService],
          },
        ],
      },
    ]),
  ],
})
export class AdminRoutingModule {}
