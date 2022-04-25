import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITimesheetProjectMember } from '../timesheet-project-member.model';

@Component({
  selector: 'jhi-timesheet-project-member-detail',
  templateUrl: './timesheet-project-member-detail.component.html',
})
export class TimesheetProjectMemberDetailComponent implements OnInit {
  timesheetProjectMember: ITimesheetProjectMember | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetProjectMember }) => {
      this.timesheetProjectMember = timesheetProjectMember;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
