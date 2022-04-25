import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTask } from '../timesheet-task.model';
import { TimesheetTaskService } from '../service/timesheet-task.service';

@Component({
  templateUrl: './timesheet-task-delete-dialog.component.html',
})
export class TimesheetTaskDeleteDialogComponent {
  timesheetTask?: ITimesheetTask;

  constructor(protected timesheetTaskService: TimesheetTaskService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.timesheetTaskService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
