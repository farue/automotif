import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { MembersModule } from './members.module';
import { MembersComponent } from './members.component';

export const MEMBERS_ROUTE: Route = {
  path: '',
  component: MembersComponent,
  data: {
    pageTitle: 'admin.members.title',
  },
};

@NgModule({
  imports: [MembersModule, RouterModule.forChild([MEMBERS_ROUTE])],
})
export class MembersRoutingModule {}
