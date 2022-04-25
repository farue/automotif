import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { TimesheetProjectComponent } from './list/timesheet-project.component';
import { TimesheetProjectDetailComponent } from './detail/timesheet-project-detail.component';
import { TimesheetProjectUpdateComponent } from './update/timesheet-project-update.component';
import { TimesheetProjectDeleteDialogComponent } from './delete/timesheet-project-delete-dialog.component';
import { TimesheetProjectRoutingModule } from './route/timesheet-project-routing.module';

@NgModule({
  imports: [SharedModule, TimesheetProjectRoutingModule],
  declarations: [
    TimesheetProjectComponent,
    TimesheetProjectDetailComponent,
    TimesheetProjectUpdateComponent,
    TimesheetProjectDeleteDialogComponent,
  ],
  entryComponents: [TimesheetProjectDeleteDialogComponent],
})
export class TimesheetProjectModule {}
