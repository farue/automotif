import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITimesheetTime } from '../timesheet-time.model';

@Component({
  selector: 'jhi-timesheet-time-detail',
  templateUrl: './timesheet-time-detail.component.html',
})
export class TimesheetTimeDetailComponent implements OnInit {
  timesheetTime: ITimesheetTime | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTime }) => {
      this.timesheetTime = timesheetTime;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
