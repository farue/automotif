import { Component } from '@angular/core';
import { VerificationService } from './verification.service';
import { MediaService } from '../../shared/service/media.service';
import dayjs from 'dayjs/esm';
import { Verification } from './verification.model';
import { MtxDialog } from '@ng-matero/extensions/dialog';
import { finalize } from 'rxjs/operators'; // Import the finalize operato

@Component({
  selector: 'jhi-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss'],
})
export class VerificationComponent {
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

  constructor(private service: VerificationService, private mtxDialog: MtxDialog) {}

  ngOnInit(): void {
    this.service
      .getUnverifiedUsers()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(
        unverifiedUsers => {
          this.verifications = unverifiedUsers;
          console.log('test: ', this.verifications);
        },
        error => {
          console.error('Error fetching unverified users:', error);
        }
      );
  }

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
}
