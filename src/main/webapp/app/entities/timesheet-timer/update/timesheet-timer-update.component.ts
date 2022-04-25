import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITimesheetTimer, TimesheetTimer } from '../timesheet-timer.model';
import { TimesheetTimerService } from '../service/timesheet-timer.service';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';

@Component({
  selector: 'jhi-timesheet-timer-update',
  templateUrl: './timesheet-timer-update.component.html',
})
export class TimesheetTimerUpdateComponent implements OnInit {
  isSaving = false;

  timesheetsCollection: ITimesheet[] = [];

  editForm = this.fb.group({
    id: [],
    start: [null, [Validators.required]],
    pauseStart: [],
    pause: [],
    timesheet: [null, Validators.required],
  });

  constructor(
    protected timesheetTimerService: TimesheetTimerService,
    protected timesheetService: TimesheetService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTimer }) => {
      if (timesheetTimer.id === undefined) {
        const today = dayjs().startOf('day');
        timesheetTimer.start = today;
        timesheetTimer.pauseStart = today;
      }

      this.updateForm(timesheetTimer);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheetTimer = this.createFromForm();
    if (timesheetTimer.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetTimerService.update(timesheetTimer));
    } else {
      this.subscribeToSaveResponse(this.timesheetTimerService.create(timesheetTimer));
    }
  }

  trackTimesheetById(index: number, item: ITimesheet): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheetTimer>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(timesheetTimer: ITimesheetTimer): void {
    this.editForm.patchValue({
      id: timesheetTimer.id,
      start: timesheetTimer.start ? timesheetTimer.start.format(DATE_TIME_FORMAT) : null,
      pauseStart: timesheetTimer.pauseStart ? timesheetTimer.pauseStart.format(DATE_TIME_FORMAT) : null,
      pause: timesheetTimer.pause,
      timesheet: timesheetTimer.timesheet,
    });

    this.timesheetsCollection = this.timesheetService.addTimesheetToCollectionIfMissing(
      this.timesheetsCollection,
      timesheetTimer.timesheet
    );
  }

  protected loadRelationshipsOptions(): void {
    this.timesheetService
      .query({ filter: 'timesheettimer-is-null' })
      .pipe(map((res: HttpResponse<ITimesheet[]>) => res.body ?? []))
      .pipe(
        map((timesheets: ITimesheet[]) =>
          this.timesheetService.addTimesheetToCollectionIfMissing(timesheets, this.editForm.get('timesheet')!.value)
        )
      )
      .subscribe((timesheets: ITimesheet[]) => (this.timesheetsCollection = timesheets));
  }

  protected createFromForm(): ITimesheetTimer {
    return {
      ...new TimesheetTimer(),
      id: this.editForm.get(['id'])!.value,
      start: this.editForm.get(['start'])!.value ? dayjs(this.editForm.get(['start'])!.value, DATE_TIME_FORMAT) : undefined,
      pauseStart: this.editForm.get(['pauseStart'])!.value ? dayjs(this.editForm.get(['pauseStart'])!.value, DATE_TIME_FORMAT) : undefined,
      pause: this.editForm.get(['pause'])!.value,
      timesheet: this.editForm.get(['timesheet'])!.value,
    };
  }
}
