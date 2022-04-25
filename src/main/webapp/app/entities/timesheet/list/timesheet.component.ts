import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheet } from '../timesheet.model';
import { TimesheetService } from '../service/timesheet.service';
import { TimesheetDeleteDialogComponent } from '../delete/timesheet-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet',
  templateUrl: './timesheet.component.html',
})
export class TimesheetComponent implements OnInit {
  timesheets?: ITimesheet[];
  isLoading = false;

  constructor(protected timesheetService: TimesheetService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetService.query().subscribe({
      next: (res: HttpResponse<ITimesheet[]>) => {
        this.isLoading = false;
        this.timesheets = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheet): number {
    return item.id!;
  }

  delete(timesheet: ITimesheet): void {
    const modalRef = this.modalService.open(TimesheetDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheet = timesheet;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
