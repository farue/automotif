import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TimesheetProjectMemberComponent } from '../list/timesheet-project-member.component';
import { TimesheetProjectMemberDetailComponent } from '../detail/timesheet-project-member-detail.component';
import { TimesheetProjectMemberUpdateComponent } from '../update/timesheet-project-member-update.component';
import { TimesheetProjectMemberRoutingResolveService } from './timesheet-project-member-routing-resolve.service';

const timesheetProjectMemberRoute: Routes = [
  {
    path: '',
    component: TimesheetProjectMemberComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TimesheetProjectMemberDetailComponent,
    resolve: {
      timesheetProjectMember: TimesheetProjectMemberRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TimesheetProjectMemberUpdateComponent,
    resolve: {
      timesheetProjectMember: TimesheetProjectMemberRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TimesheetProjectMemberUpdateComponent,
    resolve: {
      timesheetProjectMember: TimesheetProjectMemberRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(timesheetProjectMemberRoute)],
  exports: [RouterModule],
})
export class TimesheetProjectMemberRoutingModule {}
