import { Route } from '@angular/router';

import { TimesheetComponent } from '../timesheet.component';
import { TimesheetTimesComponent } from '../timesheet-times/timesheet-times.component';
import { TimesheetResolverService } from './timesheet-resolver.service';
import { TimesheetTimesUpdateComponent } from '../timesheet-times/update/timesheet-times-update.component';
import { UserRouteAccessService } from '../../../core/auth/user-route-access.service';
import { TimeResolverService } from './time-resolver.service';

export const TIMESHEET_ROUTES: Route[] = [
  {
    path: '',
    component: TimesheetComponent,
    data: {
      pageTitle: 'services-overview.timesheet.title',
    },
    pathMatch: 'full',
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':timesheetId/time',
    component: TimesheetTimesComponent,
    resolve: {
      timesheet: TimesheetResolverService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':timesheetId/time/new',
    component: TimesheetTimesUpdateComponent,
    resolve: {
      timesheet: TimesheetResolverService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':timesheetId/time/:timeId/edit',
    component: TimesheetTimesUpdateComponent,
    resolve: {
      timesheet: TimesheetResolverService,
      time: TimeResolverService,
    },
    canActivate: [UserRouteAccessService],
  },
];
