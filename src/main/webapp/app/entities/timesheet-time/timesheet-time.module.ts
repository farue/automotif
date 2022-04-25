import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { TimesheetTimeComponent } from './list/timesheet-time.component';
import { TimesheetTimeDetailComponent } from './detail/timesheet-time-detail.component';
import { TimesheetTimeUpdateComponent } from './update/timesheet-time-update.component';
import { TimesheetTimeDeleteDialogComponent } from './delete/timesheet-time-delete-dialog.component';
import { TimesheetTimeRoutingModule } from './route/timesheet-time-routing.module';

@NgModule({
  imports: [SharedModule, TimesheetTimeRoutingModule],
  declarations: [TimesheetTimeComponent, TimesheetTimeDetailComponent, TimesheetTimeUpdateComponent, TimesheetTimeDeleteDialogComponent],
  entryComponents: [TimesheetTimeDeleteDialogComponent],
})
export class TimesheetTimeModule {}
