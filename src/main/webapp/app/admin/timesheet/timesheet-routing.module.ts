import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TimesheetComponent } from './timesheet.component';
import { TimesheetModule } from './timesheet.module';
import { TimesheetTimesComponent } from '../../services/timesheet/timesheet-times/timesheet-times.component';
import { TimesheetResolverService } from '../../services/timesheet/route/timesheet-resolver.service';

@NgModule({
  imports: [
    TimesheetModule,
    RouterModule.forChild([
      {
        path: '',
        component: TimesheetComponent,
        data: {
          pageTitle: 'admin.teams.title',
        },
      },
      {
        path: ':timesheetId/times',
        component: TimesheetTimesComponent,
        resolve: {
          timesheet: TimesheetResolverService,
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class TimesheetRoutingModule {}
