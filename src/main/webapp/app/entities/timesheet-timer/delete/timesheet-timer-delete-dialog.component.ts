import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTimer } from '../timesheet-timer.model';
import { TimesheetTimerService } from '../service/timesheet-timer.service';

@Component({
  templateUrl: './timesheet-timer-delete-dialog.component.html',
})
export class TimesheetTimerDeleteDialogComponent {
  timesheetTimer?: ITimesheetTimer;

  constructor(protected timesheetTimerService: TimesheetTimerService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.timesheetTimerService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
