import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTime } from '../timesheet-time.model';
import { TimesheetTimeService } from '../service/timesheet-time.service';
import { TimesheetTimeDeleteDialogComponent } from '../delete/timesheet-time-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet-time',
  templateUrl: './timesheet-time.component.html',
})
export class TimesheetTimeComponent implements OnInit {
  timesheetTimes?: ITimesheetTime[];
  isLoading = false;

  constructor(protected timesheetTimeService: TimesheetTimeService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetTimeService.query().subscribe({
      next: (res: HttpResponse<ITimesheetTime[]>) => {
        this.isLoading = false;
        this.timesheetTimes = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheetTime): number {
    return item.id!;
  }

  delete(timesheetTime: ITimesheetTime): void {
    const modalRef = this.modalService.open(TimesheetTimeDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheetTime = timesheetTime;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
