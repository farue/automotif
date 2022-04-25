import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITimesheetProjectMember } from '../timesheet-project-member.model';
import { TimesheetProjectMemberService } from '../service/timesheet-project-member.service';
import { TimesheetProjectMemberDeleteDialogComponent } from '../delete/timesheet-project-member-delete-dialog.component';

@Component({
  selector: 'jhi-timesheet-project-member',
  templateUrl: './timesheet-project-member.component.html',
})
export class TimesheetProjectMemberComponent implements OnInit {
  timesheetProjectMembers?: ITimesheetProjectMember[];
  isLoading = false;

  constructor(protected timesheetProjectMemberService: TimesheetProjectMemberService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.timesheetProjectMemberService.query().subscribe({
      next: (res: HttpResponse<ITimesheetProjectMember[]>) => {
        this.isLoading = false;
        this.timesheetProjectMembers = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: ITimesheetProjectMember): number {
    return item.id!;
  }

  delete(timesheetProjectMember: ITimesheetProjectMember): void {
    const modalRef = this.modalService.open(TimesheetProjectMemberDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.timesheetProjectMember = timesheetProjectMember;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
