import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TimesheetProjectComponent } from '../list/timesheet-project.component';
import { TimesheetProjectDetailComponent } from '../detail/timesheet-project-detail.component';
import { TimesheetProjectUpdateComponent } from '../update/timesheet-project-update.component';
import { TimesheetProjectRoutingResolveService } from './timesheet-project-routing-resolve.service';

const timesheetProjectRoute: Routes = [
  {
    path: '',
    component: TimesheetProjectComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TimesheetProjectDetailComponent,
    resolve: {
      timesheetProject: TimesheetProjectRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TimesheetProjectUpdateComponent,
    resolve: {
      timesheetProject: TimesheetProjectRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TimesheetProjectUpdateComponent,
    resolve: {
      timesheetProject: TimesheetProjectRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(timesheetProjectRoute)],
  exports: [RouterModule],
})
export class TimesheetProjectRoutingModule {}
