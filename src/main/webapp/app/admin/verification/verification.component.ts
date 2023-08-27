import { Component } from '@angular/core';
import { VerificationService } from './verification.service';
import { MediaService } from '../../shared/service/media.service';
import { FormBuilder, Validators } from '@angular/forms';
import dayjs from 'dayjs/esm';
import { finalize } from 'rxjs/operators';
import { Verification } from './verification.model';
import plugin from 'dayjs/plugin/duration';
import { MtxDialog } from '@ng-matero/extensions/dialog';
import { MtxDialogData } from '@ng-matero/extensions/dialog';

@Component({
  selector: 'jhi-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss'],
})
export class VerificationComponent {
  mobileMode$ = this.mediaService.isXs$;
  loading = false;
  verifications: Verification[] = [];
  tenantData = [
    {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      apartmentNo: 'A-123',
      registrationDate: '2023-08-19',
      idDocument: 'ID123',
      contractDocument: 'Contract456',
      leaseNo: 'L-789',
      leaseStart: '2023-09-01',
      leaseEnd: '2024-08-31',
    },
    {
      firstName: 'Alex',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      apartmentNo: 'A-123',
      registrationDate: '2023-08-19',
      idDocument: 'ID123',
      contractDocument: 'Contract456',
      leaseNo: 'L-789',
      leaseStart: '2023-09-01',
      leaseEnd: '2024-08-31',
    },
    {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      apartmentNo: 'A-123',
      registrationDate: '2023-08-19',
      idDocument: 'ID123',
      contractDocument: 'Contract456',
      leaseNo: 'L-789',
      leaseStart: '2023-09-01',
      leaseEnd: '2024-08-31',
    },
    {
      firstName: 'Max',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      apartmentNo: 'A-123',
      registrationDate: '2023-08-19',
      idDocument: 'ID123',
      contractDocument: 'Contract456',
      leaseNo: 'L-789',
      leaseStart: '2023-09-01',
      leaseEnd: '2024-08-31',
    },
  ];

  formGroup = this.fb.group({
    earliest: [null, Validators.required],
    latest: [null, Validators.required],
  });

  constructor(
    private service: VerificationService,
    private fb: FormBuilder,
    private mediaService: MediaService,
    private mtxDialog: MtxDialog
  ) {}

  downloadFile(fileName: string): void {
    const fileUrl = `content/${fileName}`;
    const link = document.createElement('a');
    link.href = fileUrl;
    link.target = '_blank';
    link.download = fileName;
    link.click();
  }

  get datetimeInputPattern(): string {
    const localeData = dayjs.localeData();
    return `${localeData.longDateFormat('L')} ${localeData.longDateFormat('LT')}`;
  }

  confirmVerification(id: number): void {
    this.mtxDialog.confirm('Verification', 'Are you sure you want to verify this user?', () => {
      console.log('Id passed:', id);
      // this.doReverse(id);
    });
  }

  confirmDeletion(id: number): void {
    this.mtxDialog.confirm('Deletion', 'Are you sure you want to delete this user?', () => {
      console.log('Id passed:', id);
    });
  }

  calculateVerifications(): void {
    // this.loading = true;
    // const earliest = this.formGroup.get('earliest')!.value;
    // const latest = this.formGroup.get('latest')!.value;
    // this.service
    //   .getAll(earliest, latest)
    //   .pipe(finalize(() => (this.loading = false)))
    //   .subscribe(verifications => (this.verifications = verifications));
  }

  duration(seconds: number): plugin.Duration {
    return dayjs.duration(seconds * 1000);
  }
}
