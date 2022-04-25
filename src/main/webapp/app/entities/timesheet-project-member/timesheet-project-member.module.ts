import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { TimesheetProjectMemberComponent } from './list/timesheet-project-member.component';
import { TimesheetProjectMemberDetailComponent } from './detail/timesheet-project-member-detail.component';
import { TimesheetProjectMemberUpdateComponent } from './update/timesheet-project-member-update.component';
import { TimesheetProjectMemberDeleteDialogComponent } from './delete/timesheet-project-member-delete-dialog.component';
import { TimesheetProjectMemberRoutingModule } from './route/timesheet-project-member-routing.module';

@NgModule({
  imports: [SharedModule, TimesheetProjectMemberRoutingModule],
  declarations: [
    TimesheetProjectMemberComponent,
    TimesheetProjectMemberDetailComponent,
    TimesheetProjectMemberUpdateComponent,
    TimesheetProjectMemberDeleteDialogComponent,
  ],
  entryComponents: [TimesheetProjectMemberDeleteDialogComponent],
})
export class TimesheetProjectMemberModule {}
