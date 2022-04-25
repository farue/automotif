import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTime } from '../timesheet-time.model';
import { TimesheetTimeService } from '../service/timesheet-time.service';

@Component({
  templateUrl: './timesheet-time-delete-dialog.component.html',
})
export class TimesheetTimeDeleteDialogComponent {
  timesheetTime?: ITimesheetTime;

  constructor(protected timesheetTimeService: TimesheetTimeService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.timesheetTimeService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
