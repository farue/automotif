import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { TimesheetTimerComponent } from './list/timesheet-timer.component';
import { TimesheetTimerDetailComponent } from './detail/timesheet-timer-detail.component';
import { TimesheetTimerUpdateComponent } from './update/timesheet-timer-update.component';
import { TimesheetTimerDeleteDialogComponent } from './delete/timesheet-timer-delete-dialog.component';
import { TimesheetTimerRoutingModule } from './route/timesheet-timer-routing.module';

@NgModule({
  imports: [SharedModule, TimesheetTimerRoutingModule],
  declarations: [
    TimesheetTimerComponent,
    TimesheetTimerDetailComponent,
    TimesheetTimerUpdateComponent,
    TimesheetTimerDeleteDialogComponent,
  ],
  entryComponents: [TimesheetTimerDeleteDialogComponent],
})
export class TimesheetTimerModule {}
