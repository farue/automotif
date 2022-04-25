import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { ITimesheet, Timesheet } from '../timesheet.model';
import { TimesheetService } from '../service/timesheet.service';
import { ITenant } from 'app/entities/tenant/tenant.model';
import { TenantService } from 'app/entities/tenant/service/tenant.service';

@Component({
  selector: 'jhi-timesheet-update',
  templateUrl: './timesheet-update.component.html',
})
export class TimesheetUpdateComponent implements OnInit {
  isSaving = false;

  membersCollection: ITenant[] = [];

  editForm = this.fb.group({
    id: [],
    enabled: [null, [Validators.required]],
    member: [null, Validators.required],
  });

  constructor(
    protected timesheetService: TimesheetService,
    protected tenantService: TenantService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ timesheet }) => {
      this.updateForm(timesheet);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const timesheet = this.createFromForm();
    if (timesheet.id !== undefined) {
      this.subscribeToSaveResponse(this.timesheetService.update(timesheet));
    } else {
      this.subscribeToSaveResponse(this.timesheetService.create(timesheet));
    }
  }

  trackTenantById(index: number, item: ITenant): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITimesheet>>): void {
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

  protected updateForm(timesheet: ITimesheet): void {
    this.editForm.patchValue({
      id: timesheet.id,
      enabled: timesheet.enabled,
      member: timesheet.member,
    });

    this.membersCollection = this.tenantService.addTenantToCollectionIfMissing(this.membersCollection, timesheet.member);
  }

  protected loadRelationshipsOptions(): void {
    this.tenantService
      .query({ filter: 'timesheet-is-null' })
      .pipe(map((res: HttpResponse<ITenant[]>) => res.body ?? []))
      .pipe(map((tenants: ITenant[]) => this.tenantService.addTenantToCollectionIfMissing(tenants, this.editForm.get('member')!.value)))
      .subscribe((tenants: ITenant[]) => (this.membersCollection = tenants));
  }

  protected createFromForm(): ITimesheet {
    return {
      ...new Timesheet(),
      id: this.editForm.get(['id'])!.value,
      enabled: this.editForm.get(['enabled'])!.value,
      member: this.editForm.get(['member'])!.value,
    };
  }
}
