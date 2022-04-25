import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TIMESHEET_ROUTES } from './timesheet.route';
import { TimesheetModule } from '../timesheet.module';

@NgModule({
  imports: [TimesheetModule, RouterModule.forChild(TIMESHEET_ROUTES)],
})
export class TimesheetRoutingModule {}
