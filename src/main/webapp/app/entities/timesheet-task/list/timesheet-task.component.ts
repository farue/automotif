import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetTask } from '../timesheet-task.model';
import { TimesheetTaskService } from '../service/timesheet-task.service';
import { TimesheetTaskDeleteDialogComponent } from '../delete/timesheet-task-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet-task',
  templateUrl: './timesheet-task.component.html',
})
export class TimesheetTaskComponent implements OnInit {
  timesheetTasks?: ITimesheetTask[];
  isLoading = false;

  constructor(protected timesheetTaskService: TimesheetTaskService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetTaskService.query().subscribe({
      next: (res: HttpResponse<ITimesheetTask[]>) => {
        this.isLoading = false;
        this.timesheetTasks = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheetTask): number {
    return item.id!;
  }

  delete(timesheetTask: ITimesheetTask): void {
    const modalRef = this.modalService.open(TimesheetTaskDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheetTask = timesheetTask;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
