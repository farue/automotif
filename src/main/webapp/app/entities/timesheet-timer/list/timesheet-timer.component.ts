import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTimer } from '../timesheet-timer.model';
import { TimesheetTimerService } from '../service/timesheet-timer.service';
import { TimesheetTimerDeleteDialogComponent } from '../delete/timesheet-timer-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet-timer',
  templateUrl: './timesheet-timer.component.html',
})
export class TimesheetTimerComponent implements OnInit {
  timesheetTimers?: ITimesheetTimer[];
  isLoading = false;

  constructor(protected timesheetTimerService: TimesheetTimerService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetTimerService.query().subscribe({
      next: (res: HttpResponse<ITimesheetTimer[]>) => {
        this.isLoading = false;
        this.timesheetTimers = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheetTimer): number {
    return item.id!;
  }

  delete(timesheetTimer: ITimesheetTimer): void {
    const modalRef = this.modalService.open(TimesheetTimerDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheetTimer = timesheetTimer;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
