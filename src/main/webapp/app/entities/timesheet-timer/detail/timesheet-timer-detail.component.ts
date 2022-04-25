import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITimesheetTimer } from '../timesheet-timer.model';

@Component({
  selector: 'jhi-timesheet-timer-detail',
  templateUrl: './timesheet-timer-detail.component.html',
})
export class TimesheetTimerDetailComponent implements OnInit {
  timesheetTimer: ITimesheetTimer | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTimer }) => {
      this.timesheetTimer = timesheetTimer;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
