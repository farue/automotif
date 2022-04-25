import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TimesheetTimerComponent } from '../list/timesheet-timer.component';
import { TimesheetTimerDetailComponent } from '../detail/timesheet-timer-detail.component';
import { TimesheetTimerUpdateComponent } from '../update/timesheet-timer-update.component';
import { TimesheetTimerRoutingResolveService } from './timesheet-timer-routing-resolve.service';

const timesheetTimerRoute: Routes = [
  {
    path: '',
    component: TimesheetTimerComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TimesheetTimerDetailComponent,
    resolve: {
      timesheetTimer: TimesheetTimerRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TimesheetTimerUpdateComponent,
    resolve: {
      timesheetTimer: TimesheetTimerRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TimesheetTimerUpdateComponent,
    resolve: {
      timesheetTimer: TimesheetTimerRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(timesheetTimerRoute)],
  exports: [RouterModule],
})
export class TimesheetTimerRoutingModule {}
