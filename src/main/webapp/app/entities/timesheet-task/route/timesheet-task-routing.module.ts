import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TimesheetTaskComponent } from '../list/timesheet-task.component';
import { TimesheetTaskDetailComponent } from '../detail/timesheet-task-detail.component';
import { TimesheetTaskUpdateComponent } from '../update/timesheet-task-update.component';
import { TimesheetTaskRoutingResolveService } from './timesheet-task-routing-resolve.service';

const timesheetTaskRoute: Routes = [
  {
    path: '',
    component: TimesheetTaskComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TimesheetTaskDetailComponent,
    resolve: {
      timesheetTask: TimesheetTaskRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TimesheetTaskUpdateComponent,
    resolve: {
      timesheetTask: TimesheetTaskRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TimesheetTaskUpdateComponent,
    resolve: {
      timesheetTask: TimesheetTaskRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(timesheetTaskRoute)],
  exports: [RouterModule],
})
export class TimesheetTaskRoutingModule {}
