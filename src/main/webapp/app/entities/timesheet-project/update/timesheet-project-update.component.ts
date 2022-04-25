import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITimesheetProject, TimesheetProject } from '../timesheet-project.model';
import { TimesheetProjectService } from '../service/timesheet-project.service';
import { ITenant } from 'app/entities/tenant/tenant.model';
import { TenantService } from 'app/entities/tenant/service/tenant.service';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';
import { TimesheetTaskService } from 'app/entities/timesheet-task/service/timesheet-task.service';

@Component({
  selector: 'jhi-timesheet-project-update',
  templateUrl: './timesheet-project-update.component.html',
})
export class TimesheetProjectUpdateComponent implements OnInit {
  isSaving = false;

  tenantsSharedCollection: ITenant[] = [];
  timesheetTasksSharedCollection: ITimesheetTask[] = [];

  editForm = this.fb.group({
    id: [],
    name: [null, [Validators.required]],
    start: [],
    end: [],
    owner: [null, Validators.required],
    tasks: [],
  });

  constructor(
    protected timesheetProjectService: TimesheetProjectService,
    protected tenantService: TenantService,
    protected timesheetTaskService: TimesheetTaskService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetProject }) => {
      if (timesheetProject.id === undefined) {
        const today = dayjs().startOf('day');
        timesheetProject.start = today;
        timesheetProject.end = today;
      }

      this.updateForm(timesheetProject);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheetProject = this.createFromForm();
    if (timesheetProject.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetProjectService.update(timesheetProject));
    } else {
      this.subscribeToSaveResponse(this.timesheetProjectService.create(timesheetProject));
    }
  }

  trackTenantById(index: number, item: ITenant): number {
    return item.id!;
  }

  trackTimesheetTaskById(index: number, item: ITimesheetTask): number {
    return item.id!;
  }

  getSelectedTimesheetTask(option: ITimesheetTask, selectedVals?: ITimesheetTask[]): ITimesheetTask {
    if (selectedVals) {
      for (const selectedVal of selectedVals) {
        if (option.id === selectedVal.id) {
          return selectedVal;
        }
      }
    }
    return option;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheetProject>>): void {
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

  protected updateForm(timesheetProject: ITimesheetProject): void {
    this.editForm.patchValue({
      id: timesheetProject.id,
      name: timesheetProject.name,
      start: timesheetProject.start ? timesheetProject.start.format(DATE_TIME_FORMAT) : null,
      end: timesheetProject.end ? timesheetProject.end.format(DATE_TIME_FORMAT) : null,
      owner: timesheetProject.owner,
      tasks: timesheetProject.tasks,
    });

    this.tenantsSharedCollection = this.tenantService.addTenantToCollectionIfMissing(this.tenantsSharedCollection, timesheetProject.owner);
    this.timesheetTasksSharedCollection = this.timesheetTaskService.addTimesheetTaskToCollectionIfMissing(
      this.timesheetTasksSharedCollection,
      ...(timesheetProject.tasks ?? [])
    );
  }

  protected loadRelationshipsOptions(): void {
    this.tenantService
      .query()
      .pipe(map((res: HttpResponse<ITenant[]>) => res.body ?? []))
      .pipe(map((tenants: ITenant[]) => this.tenantService.addTenantToCollectionIfMissing(tenants, this.editForm.get('owner')!.value)))
      .subscribe((tenants: ITenant[]) => (this.tenantsSharedCollection = tenants));

    this.timesheetTaskService
      .query()
      .pipe(map((res: HttpResponse<ITimesheetTask[]>) => res.body ?? []))
      .pipe(
        map((timesheetTasks: ITimesheetTask[]) =>
          this.timesheetTaskService.addTimesheetTaskToCollectionIfMissing(timesheetTasks, ...(this.editForm.get('tasks')!.value ?? []))
        )
      )
      .subscribe((timesheetTasks: ITimesheetTask[]) => (this.timesheetTasksSharedCollection = timesheetTasks));
  }

  protected createFromForm(): ITimesheetProject {
    return {
      ...new TimesheetProject(),
      id: this.editForm.get(['id'])!.value,
      name: this.editForm.get(['name'])!.value,
      start: this.editForm.get(['start'])!.value ? dayjs(this.editForm.get(['start'])!.value, DATE_TIME_FORMAT) : undefined,
      end: this.editForm.get(['end'])!.value ? dayjs(this.editForm.get(['end'])!.value, DATE_TIME_FORMAT) : undefined,
      owner: this.editForm.get(['owner'])!.value,
      tasks: this.editForm.get(['tasks'])!.value,
    };
  }
}
