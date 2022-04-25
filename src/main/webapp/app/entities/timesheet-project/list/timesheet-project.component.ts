import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetProject } from '../timesheet-project.model';
import { TimesheetProjectService } from '../service/timesheet-project.service';
import { TimesheetProjectDeleteDialogComponent } from '../delete/timesheet-project-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet-project',
  templateUrl: './timesheet-project.component.html',
})
export class TimesheetProjectComponent implements OnInit {
  timesheetProjects?: ITimesheetProject[];
  isLoading = false;

  constructor(protected timesheetProjectService: TimesheetProjectService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetProjectService.query().subscribe({
      next: (res: HttpResponse<ITimesheetProject[]>) => {
        this.isLoading = false;
        this.timesheetProjects = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheetProject): number {
    return item.id!;
  }

  delete(timesheetProject: ITimesheetProject): void {
    const modalRef = this.modalService.open(TimesheetProjectDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheetProject = timesheetProject;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
