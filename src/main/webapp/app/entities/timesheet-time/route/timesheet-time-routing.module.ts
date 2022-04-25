import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TimesheetTimeComponent } from '../list/timesheet-time.component';
import { TimesheetTimeDetailComponent } from '../detail/timesheet-time-detail.component';
import { TimesheetTimeUpdateComponent } from '../update/timesheet-time-update.component';
import { TimesheetTimeRoutingResolveService } from './timesheet-time-routing-resolve.service';

const timesheetTimeRoute: Routes = [
  {
    path: '',
    component: TimesheetTimeComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TimesheetTimeDetailComponent,
    resolve: {
      timesheetTime: TimesheetTimeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TimesheetTimeUpdateComponent,
    resolve: {
      timesheetTime: TimesheetTimeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TimesheetTimeUpdateComponent,
    resolve: {
      timesheetTime: TimesheetTimeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(timesheetTimeRoute)],
  exports: [RouterModule],
})
export class TimesheetTimeRoutingModule {}
