import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetProject } from '../timesheet-project.model';
import { TimesheetProjectService } from '../service/timesheet-project.service';

@Component({
  templateUrl: './timesheet-project-delete-dialog.component.html',
})
export class TimesheetProjectDeleteDialogComponent {
  timesheetProject?: ITimesheetProject;

  constructor(protected timesheetProjectService: TimesheetProjectService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.timesheetProjectService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
