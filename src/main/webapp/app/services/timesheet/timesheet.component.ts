import { Component, Input, OnInit } from '@angular/core';
import { TimesheetService } from './timesheet.service';
import { ITimesheet } from '../../entities/timesheet/timesheet.model';
import { tap } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'jhi-timesheet',
  templateUrl: './timesheet.component.html',
  styleUrls: ['./timesheet.component.scss'],
})
export class TimesheetComponent implements OnInit {
  @Input()
  autoRedirectIfOneItem = true;

  timesheets: ITimesheet[] = [];

  constructor(private timesheetService: TimesheetService, private activatedRoute: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.timesheetService
      .getMyTimesheets()
      .pipe(
        tap(timesheets => {
          this.timesheets = timesheets;
        }),
        tap(timesheets => {
          if (this.autoRedirectIfOneItem && timesheets.length === 1) {
            this.router.navigate([timesheets[0].id, 'time'], {
              relativeTo: this.activatedRoute,
              replaceUrl: true,
            });
          }
        })
      )
      .subscribe();
  }
}
