import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { TeamsComponent } from './teams.component';
import { TeamsModule } from './teams.module';

export const TEAMS_ROUTE: Route = {
  path: '',
  component: TeamsComponent,
  data: {
    pageTitle: 'admin.teams.title',
  },
};

@NgModule({
  imports: [TeamsModule, RouterModule.forChild([TEAMS_ROUTE])],
})
export class TeamsRoutingModule {}
