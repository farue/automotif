import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITimesheetTime, TimesheetTime } from '../timesheet-time.model';
import { TimesheetTimeService } from '../service/timesheet-time.service';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { TimesheetProjectService } from 'app/entities/timesheet-project/service/timesheet-project.service';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';
import { TimesheetTaskService } from 'app/entities/timesheet-task/service/timesheet-task.service';

@Component({
  selector: 'jhi-timesheet-time-update',
  templateUrl: './timesheet-time-update.component.html',
})
export class TimesheetTimeUpdateComponent implements OnInit {
  isSaving = false;

  timesheetsSharedCollection: ITimesheet[] = [];
  timesheetProjectsSharedCollection: ITimesheetProject[] = [];
  timesheetTasksSharedCollection: ITimesheetTask[] = [];

  editForm = this.fb.group({
    id: [],
    start: [],
    end: [],
    effectiveTime: [null, [Validators.required]],
    pause: [null, [Validators.required]],
    description: [null, [Validators.required, Validators.maxLength(65535)]],
    editedFactor: [],
    editedConstant: [],
    timesheet: [null, Validators.required],
    project: [null, Validators.required],
    task: [null, Validators.required],
  });

  constructor(
    protected timesheetTimeService: TimesheetTimeService,
    protected timesheetService: TimesheetService,
    protected timesheetProjectService: TimesheetProjectService,
    protected timesheetTaskService: TimesheetTaskService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTime }) => {
      if (timesheetTime.id === undefined) {
        const today = dayjs().startOf('day');
        timesheetTime.start = today;
        timesheetTime.end = today;
      }

      this.updateForm(timesheetTime);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheetTime = this.createFromForm();
    if (timesheetTime.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetTimeService.update(timesheetTime));
    } else {
      this.subscribeToSaveResponse(this.timesheetTimeService.create(timesheetTime));
    }
  }

  trackTimesheetById(index: number, item: ITimesheet): number {
    return item.id!;
  }

  trackTimesheetProjectById(index: number, item: ITimesheetProject): number {
    return item.id!;
  }

  trackTimesheetTaskById(index: number, item: ITimesheetTask): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheetTime>>): void {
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

  protected updateForm(timesheetTime: ITimesheetTime): void {
    this.editForm.patchValue({
      id: timesheetTime.id,
      start: timesheetTime.start ? timesheetTime.start.format(DATE_TIME_FORMAT) : null,
      end: timesheetTime.end ? timesheetTime.end.format(DATE_TIME_FORMAT) : null,
      effectiveTime: timesheetTime.effectiveTime,
      pause: timesheetTime.pause,
      description: timesheetTime.description,
      editedFactor: timesheetTime.editedFactor,
      editedConstant: timesheetTime.editedConstant,
      timesheet: timesheetTime.timesheet,
      project: timesheetTime.project,
      task: timesheetTime.task,
    });

    this.timesheetsSharedCollection = this.timesheetService.addTimesheetToCollectionIfMissing(
      this.timesheetsSharedCollection,
      timesheetTime.timesheet
    );
    this.timesheetProjectsSharedCollection = this.timesheetProjectService.addTimesheetProjectToCollectionIfMissing(
      this.timesheetProjectsSharedCollection,
      timesheetTime.project
    );
    this.timesheetTasksSharedCollection = this.timesheetTaskService.addTimesheetTaskToCollectionIfMissing(
      this.timesheetTasksSharedCollection,
      timesheetTime.task
    );
  }

  protected loadRelationshipsOptions(): void {
    this.timesheetService
      .query()
      .pipe(map((res: HttpResponse<ITimesheet[]>) => res.body ?? []))
      .pipe(
        map((timesheets: ITimesheet[]) =>
          this.timesheetService.addTimesheetToCollectionIfMissing(timesheets, this.editForm.get('timesheet')!.value)
        )
      )
      .subscribe((timesheets: ITimesheet[]) => (this.timesheetsSharedCollection = timesheets));

    this.timesheetProjectService
      .query()
      .pipe(map((res: HttpResponse<ITimesheetProject[]>) => res.body ?? []))
      .pipe(
        map((timesheetProjects: ITimesheetProject[]) =>
          this.timesheetProjectService.addTimesheetProjectToCollectionIfMissing(timesheetProjects, this.editForm.get('project')!.value)
        )
      )
      .subscribe((timesheetProjects: ITimesheetProject[]) => (this.timesheetProjectsSharedCollection = timesheetProjects));

    this.timesheetTaskService
      .query()
      .pipe(map((res: HttpResponse<ITimesheetTask[]>) => res.body ?? []))
      .pipe(
        map((timesheetTasks: ITimesheetTask[]) =>
          this.timesheetTaskService.addTimesheetTaskToCollectionIfMissing(timesheetTasks, this.editForm.get('task')!.value)
        )
      )
      .subscribe((timesheetTasks: ITimesheetTask[]) => (this.timesheetTasksSharedCollection = timesheetTasks));
  }

  protected createFromForm(): ITimesheetTime {
    return {
      ...new TimesheetTime(),
      id: this.editForm.get(['id'])!.value,
      start: this.editForm.get(['start'])!.value ? dayjs(this.editForm.get(['start'])!.value, DATE_TIME_FORMAT) : undefined,
      end: this.editForm.get(['end'])!.value ? dayjs(this.editForm.get(['end'])!.value, DATE_TIME_FORMAT) : undefined,
      effectiveTime: this.editForm.get(['effectiveTime'])!.value,
      pause: this.editForm.get(['pause'])!.value,
      description: this.editForm.get(['description'])!.value,
      editedFactor: this.editForm.get(['editedFactor'])!.value,
      editedConstant: this.editForm.get(['editedConstant'])!.value,
      timesheet: this.editForm.get(['timesheet'])!.value,
      project: this.editForm.get(['project'])!.value,
      task: this.editForm.get(['task'])!.value,
    };
  }
}
