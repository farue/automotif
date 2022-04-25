import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { TimesheetTaskComponent } from './list/timesheet-task.component';
import { TimesheetTaskDetailComponent } from './detail/timesheet-task-detail.component';
import { TimesheetTaskUpdateComponent } from './update/timesheet-task-update.component';
import { TimesheetTaskDeleteDialogComponent } from './delete/timesheet-task-delete-dialog.component';
import { TimesheetTaskRoutingModule } from './route/timesheet-task-routing.module';

@NgModule({
  imports: [SharedModule, TimesheetTaskRoutingModule],
  declarations: [TimesheetTaskComponent, TimesheetTaskDetailComponent, TimesheetTaskUpdateComponent, TimesheetTaskDeleteDialogComponent],
  entryComponents: [TimesheetTaskDeleteDialogComponent],
})
export class TimesheetTaskModule {}
