import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITimesheetProjectMember, TimesheetProjectMember } from '../timesheet-project-member.model';
import { TimesheetProjectMemberService } from '../service/timesheet-project-member.service';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { TimesheetProjectService } from 'app/entities/timesheet-project/service/timesheet-project.service';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';

@Component({
  selector: 'jhi-timesheet-project-member-update',
  templateUrl: './timesheet-project-member-update.component.html',
})
export class TimesheetProjectMemberUpdateComponent implements OnInit {
  isSaving = false;

  timesheetProjectsSharedCollection: ITimesheetProject[] = [];
  timesheetsSharedCollection: ITimesheet[] = [];

  editForm = this.fb.group({
    id: [],
    start: [],
    end: [],
    project: [null, Validators.required],
    timesheet: [null, Validators.required],
  });

  constructor(
    protected timesheetProjectMemberService: TimesheetProjectMemberService,
    protected timesheetProjectService: TimesheetProjectService,
    protected timesheetService: TimesheetService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetProjectMember }) => {
      if (timesheetProjectMember.id === undefined) {
        const today = dayjs().startOf('day');
        timesheetProjectMember.start = today;
        timesheetProjectMember.end = today;
      }

      this.updateForm(timesheetProjectMember);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheetProjectMember = this.createFromForm();
    if (timesheetProjectMember.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetProjectMemberService.update(timesheetProjectMember));
    } else {
      this.subscribeToSaveResponse(this.timesheetProjectMemberService.create(timesheetProjectMember));
    }
  }

  trackTimesheetProjectById(index: number, item: ITimesheetProject): number {
    return item.id!;
  }

  trackTimesheetById(index: number, item: ITimesheet): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheetProjectMember>>): void {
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

  protected updateForm(timesheetProjectMember: ITimesheetProjectMember): void {
    this.editForm.patchValue({
      id: timesheetProjectMember.id,
      start: timesheetProjectMember.start ? timesheetProjectMember.start.format(DATE_TIME_FORMAT) : null,
      end: timesheetProjectMember.end ? timesheetProjectMember.end.format(DATE_TIME_FORMAT) : null,
      project: timesheetProjectMember.project,
      timesheet: timesheetProjectMember.timesheet,
    });

    this.timesheetProjectsSharedCollection = this.timesheetProjectService.addTimesheetProjectToCollectionIfMissing(
      this.timesheetProjectsSharedCollection,
      timesheetProjectMember.project
    );
    this.timesheetsSharedCollection = this.timesheetService.addTimesheetToCollectionIfMissing(
      this.timesheetsSharedCollection,
      timesheetProjectMember.timesheet
    );
  }

  protected loadRelationshipsOptions(): void {
    this.timesheetProjectService
      .query()
      .pipe(map((res: HttpResponse<ITimesheetProject[]>) => res.body ?? []))
      .pipe(
        map((timesheetProjects: ITimesheetProject[]) =>
          this.timesheetProjectService.addTimesheetProjectToCollectionIfMissing(timesheetProjects, this.editForm.get('project')!.value)
        )
      )
      .subscribe((timesheetProjects: ITimesheetProject[]) => (this.timesheetProjectsSharedCollection = timesheetProjects));

    this.timesheetService
      .query()
      .pipe(map((res: HttpResponse<ITimesheet[]>) => res.body ?? []))
      .pipe(
        map((timesheets: ITimesheet[]) =>
          this.timesheetService.addTimesheetToCollectionIfMissing(timesheets, this.editForm.get('timesheet')!.value)
        )
      )
      .subscribe((timesheets: ITimesheet[]) => (this.timesheetsSharedCollection = timesheets));
  }

  protected createFromForm(): ITimesheetProjectMember {
    return {
      ...new TimesheetProjectMember(),
      id: this.editForm.get(['id'])!.value,
      start: this.editForm.get(['start'])!.value ? dayjs(this.editForm.get(['start'])!.value, DATE_TIME_FORMAT) : undefined,
      end: this.editForm.get(['end'])!.value ? dayjs(this.editForm.get(['end'])!.value, DATE_TIME_FORMAT) : undefined,
      project: this.editForm.get(['project'])!.value,
      timesheet: this.editForm.get(['timesheet'])!.value,
    };
  }
}
