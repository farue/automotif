import { Route } from '@angular/router';

import { TimesheetComponent } from '../timesheet.component';
import { TimesheetTimesComponent } from '../timesheet-times/timesheet-times.component';
import { TimesheetResolverService } from './timesheet-resolver.service';
import { TimesheetTimesUpdateComponent } from '../timesheet-times/update/timesheet-times-update.component';

export const TIMESHEET_ROUTES: Route[] = [
  {
    path: '',
    component: TimesheetComponent,
    data: {
      pageTitle: 'services-overview.timesheet.title',
    },
    pathMatch: 'full',
  },
  {
    path: ':timesheetId/time',
    component: TimesheetTimesComponent,
    resolve: {
      timesheet: TimesheetResolverService,
    },
  },
  {
    path: ':timesheetId/time/new',
    component: TimesheetTimesUpdateComponent,
    resolve: {
      timesheet: TimesheetResolverService,
    },
  },
];
