import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TeamsComponent } from './teams.component';
import { TeamsModule } from './teams.module';
import { TeamResolveService } from './team-resolve.service';
import { TeamMembershipComponent } from './team-membership/team-membership.component';

@NgModule({
  imports: [
    TeamsModule,
    RouterModule.forChild([
      {
        path: '',
        component: TeamsComponent,
        data: {
          pageTitle: 'admin.teams.title',
        },
      },
      {
        path: ':id/members',
        component: TeamMembershipComponent,
        resolve: {
          team: TeamResolveService,
        },
      },
    ]),
  ],
})
export class TeamsRoutingModule {}
