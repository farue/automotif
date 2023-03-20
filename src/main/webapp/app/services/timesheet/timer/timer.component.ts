import { Component, OnDestroy, OnInit } from '@angular/core';
import { ITimesheetTimer } from '../timesheet.model';
import { interval, Subscription } from 'rxjs';
import { finalize, tap } from 'rxjs/operators';
import { TimesheetService } from '../timesheet.service';
import dayjs from 'dayjs/esm';
import { Router } from '@angular/router';
import { MtxDialog } from '@ng-matero/extensions/dialog';

@Component({
  selector: 'jhi-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.scss'],
})
export class TimerComponent implements OnInit, OnDestroy {
  timer: ITimesheetTimer | null = null;
  counterSubscription: Subscription | null = null;

  workedMs = 0;
  pauseMs = 0;
  isLoadingTimer = false;

  startLoading = false;
  pauseLoading = false;
  unpauseLoading = false;
  deleteLoading = false;

  constructor(private timesheetService: TimesheetService, private router: Router, private mtxDialog: MtxDialog) {}

  ngOnInit(): void {
    this.isLoadingTimer = true;
    this.timesheetService
      .getTimer()
      .pipe(
        tap(timer => (this.timer = timer)),
        tap(() => this.updateDurations()),
        finalize(() => (this.isLoadingTimer = false))
      )
      .subscribe();
    this.counterSubscription = interval(1000).subscribe(() => this.updateDurations());
  }

  ngOnDestroy(): void {
    this.counterSubscription?.unsubscribe();
  }

  startTimer(): void {
    this.startLoading = true;
    this.timesheetService
      .startTimer()
      .pipe(finalize(() => (this.startLoading = false)))
      .subscribe(timer => (this.timer = timer));
  }

  pauseTimer(): void {
    this.timesheetService
      .pauseTimer()
      .pipe(finalize(() => (this.pauseLoading = false)))
      .subscribe(timer => (this.timer = timer));
  }

  unpauseTimer(): void {
    this.timesheetService
      .unpauseTimer()
      .pipe(finalize(() => (this.unpauseLoading = false)))
      .subscribe(timer => (this.timer = timer));
  }

  stopTimer(): void {
    if (this.timer) {
      let pause = this.timer.pause ?? 0;
      if (this.timer.pauseStart) {
        pause += dayjs().diff(this.timer.pauseStart, 's');
      }
      this.timesheetService.timePreset = {
        start: this.timer.start,
        end: dayjs(),
        pause,
      };
      this.router.navigate(['services', 'timesheet', this.timer.timesheet!.id!, 'time', 'new']);
    }
  }

  deleteTimer(): void {
    this.mtxDialog.confirm(
      'Confirm delete',
      'Do you really want to delete this timer without saving?',
      () => {
        this.timesheetService
          .deleteTimer()
          .pipe(finalize(() => (this.deleteLoading = false)))
          .subscribe(() => {
            this.timer = null;
            this.workedMs = 0;
            this.pauseMs = 0;
          });
      },
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      () => {}
    );
  }

  private updateDurations(): void {
    if (this.timer) {
      if (this.timer.pauseStart) {
        this.workedMs = this.timer.pauseStart.diff(this.timer.start) - (this.timer.pause ?? 0) * 1000;
        this.pauseMs = dayjs().diff(this.timer.pauseStart) + (this.timer.pause ?? 0) * 1000;
      } else {
        this.workedMs = dayjs().diff(this.timer.start) - (this.timer.pause ?? 0) * 1000;
        this.pauseMs = (this.timer.pause ?? 0) * 1000;
      }
    }
  }
}
