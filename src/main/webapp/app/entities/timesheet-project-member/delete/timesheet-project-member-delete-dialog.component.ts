import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetProjectMember } from '../timesheet-project-member.model';
import { TimesheetProjectMemberService } from '../service/timesheet-project-member.service';

@Component({
  templateUrl: './timesheet-project-member-delete-dialog.component.html',
})
export class TimesheetProjectMemberDeleteDialogComponent {
  timesheetProjectMember?: ITimesheetProjectMember;

  constructor(protected timesheetProjectMemberService: TimesheetProjectMemberService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.timesheetProjectMemberService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
