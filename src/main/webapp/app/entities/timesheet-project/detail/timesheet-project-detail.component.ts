import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITimesheetProject } from '../timesheet-project.model';

@Component({
  selector: 'jhi-timesheet-project-detail',
  templateUrl: './timesheet-project-detail.component.html',
})
export class TimesheetProjectDetailComponent implements OnInit {
  timesheetProject: ITimesheetProject | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetProject }) => {
      this.timesheetProject = timesheetProject;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
