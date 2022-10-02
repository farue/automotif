import { RouterModule } from '@angular/router';

import { NgModule } from '@angular/core';
import { Authority } from '../config/authority.constants';
import { UserRouteAccessService } from '../core/auth/user-route-access.service';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        loadChildren: () => import('./administration/administration-routing.module').then(m => m.AdministrationRoutingModule),
        data: {
          authorities: [Authority.ADMIN],
        },
        canActivate: [UserRouteAccessService],
      },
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
    ]),
  ],
})
export class AdminRoutingModule {}
