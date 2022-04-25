import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ITimesheetTask, TimesheetTask } from '../timesheet-task.model';
import { TimesheetTaskService } from '../service/timesheet-task.service';

@Component({
  selector: 'jhi-timesheet-task-update',
  templateUrl: './timesheet-task-update.component.html',
})
export class TimesheetTaskUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    name: [null, [Validators.required]],
    enabled: [null, [Validators.required]],
    constant: [null, [Validators.required]],
    constantEditable: [null, [Validators.required]],
    factor: [null, [Validators.required]],
    factorEditable: [null, [Validators.required]],
    defaultTimespan: [],
  });

  constructor(protected timesheetTaskService: TimesheetTaskService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheetTask }) => {
      this.updateForm(timesheetTask);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheetTask = this.createFromForm();
    if (timesheetTask.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetTaskService.update(timesheetTask));
    } else {
      this.subscribeToSaveResponse(this.timesheetTaskService.create(timesheetTask));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheetTask>>): void {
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

  protected updateForm(timesheetTask: ITimesheetTask): void {
    this.editForm.patchValue({
      id: timesheetTask.id,
      name: timesheetTask.name,
      enabled: timesheetTask.enabled,
      constant: timesheetTask.constant,
      constantEditable: timesheetTask.constantEditable,
      factor: timesheetTask.factor,
      factorEditable: timesheetTask.factorEditable,
      defaultTimespan: timesheetTask.defaultTimespan,
    });
  }

  protected createFromForm(): ITimesheetTask {
    return {
      ...new TimesheetTask(),
      id: this.editForm.get(['id'])!.value,
      name: this.editForm.get(['name'])!.value,
      enabled: this.editForm.get(['enabled'])!.value,
      constant: this.editForm.get(['constant'])!.value,
      constantEditable: this.editForm.get(['constantEditable'])!.value,
      factor: this.editForm.get(['factor'])!.value,
      factorEditable: this.editForm.get(['factorEditable'])!.value,
      defaultTimespan: this.editForm.get(['defaultTimespan'])!.value,
    };
  }
}
