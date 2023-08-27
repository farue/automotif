import { Component, OnInit } from '@angular/core';
import { VerificationService } from './verification.service';
import dayjs from 'dayjs/esm';
import { Verification } from './verification.model';
import { MtxDialog } from '@ng-matero/extensions/dialog';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'jhi-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss'],
})
export class VerificationComponent implements OnInit {
  loading = false;
  verifications: Verification[] = [];
  tenantData: any[] = [
    /* ... tenant data array ... */
  ];

  constructor(private service: VerificationService, private mtxDialog: MtxDialog) {}

  ngOnInit(): void {
    this.loadUnverifiedUsers();
  }

  private loadUnverifiedUsers(): void {
    this.loading = true;
    this.service
      .getUnverifiedUsers()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(
        unverifiedUsers => {
          this.verifications = unverifiedUsers;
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
      this.service.updateUnverifiedUser(id).subscribe(
        () => {
          this.loadUnverifiedUsers();
        },
        error => {
          console.error('Error verifying user:', error);
        }
      );
    });
  }

  confirmDeletion(id: number): void {
    this.mtxDialog.confirm('Deletion', 'Are you sure you want to delete this user?', () => {
      this.service.deleteUnverifiedUser(id).subscribe(
        () => {
          this.loadUnverifiedUsers();
        },
        error => {
          console.error('Error deleting user:', error);
        }
      );
    });
  }
}
