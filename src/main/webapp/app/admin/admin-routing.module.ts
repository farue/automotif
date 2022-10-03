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
        ],
      },
    ]),
  ],
})
export class AdminRoutingModule {}
