import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITimesheetTask } from '../timesheet-task.model';

@Component({
  selector: 'jhi-timesheet-task-detail',
  templateUrl: './timesheet-task-detail.component.html',
})
export class TimesheetTaskDetailComponent implements OnInit {
  timesheetTask: ITimesheetTask | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTask }) => {
      this.timesheetTask = timesheetTask;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
