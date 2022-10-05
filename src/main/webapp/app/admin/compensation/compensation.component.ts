import { Component } from '@angular/core';
import { CompensationService } from './compensation.service';
import { MediaService } from '../../shared/service/media.service';
import { FormBuilder, Validators } from '@angular/forms';
import dayjs from 'dayjs/esm';
import { finalize } from 'rxjs/operators';
import { Compensation } from './compensation.model';
import plugin from 'dayjs/plugin/duration';

@Component({
  selector: 'jhi-compensation',
  templateUrl: './compensation.component.html',
  styleUrls: ['./compensation.component.scss'],
})
export class CompensationComponent {
  mobileMode$ = this.mediaService.isXs$;
  loading = false;
  compensations: Compensation[] = [];

  formGroup = this.fb.group({
    earliest: [null, Validators.required],
    latest: [null, Validators.required],
  });

  constructor(private service: CompensationService, private fb: FormBuilder, private mediaService: MediaService) {}

  get datetimeInputPattern(): string {
    const localeData = dayjs.localeData();
    return `${localeData.longDateFormat('L')} ${localeData.longDateFormat('LT')}`;
  }

  calculateCompensations(): void {
    this.loading = true;
    const earliest = this.formGroup.get('earliest')!.value;
    const latest = this.formGroup.get('latest')!.value;
    this.service
      .getAll(earliest, latest)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(compensations => (this.compensations = compensations));
  }

  duration(seconds: number): plugin.Duration {
    return dayjs.duration(seconds * 1000);
  }
}
