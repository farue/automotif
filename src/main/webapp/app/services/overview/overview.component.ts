import { Component } from '@angular/core';
import { WashingService } from 'app/services/washing/washing.service';
import { isEqual, last } from 'lodash-es';
import { forkJoin, Observable, of, timer } from 'rxjs';
import { catchError, distinctUntilChanged, filter, finalize, map, shareReplay, switchMap } from 'rxjs/operators';
import { LaundryMachine } from '../washing/washing.model';
import { MediaService } from 'app/shared/service/media.service';
import dayjs from 'dayjs/esm';
import { InternalTransaction, TransactionBook } from '../../shared/models/transaction.model';
import { HttpResponse } from '@angular/common/http';
import { isPresent } from 'app/core/util/operators';
import { InternetService } from '../internet/internet.service';
import { TransactionService } from '../transaction/transaction.service';
import { AccountService } from '../../core/auth/account.service';
import { Authority } from '../../config/authority.constants';
import { TimesheetService } from '../timesheet/timesheet.service';

interface TransactionBookWithTransaction {
  transactionBook: TransactionBook;
  transaction: InternalTransaction | null;
}

@Component({
  selector: 'jhi-services-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.scss'],
})
export class OverviewComponent {
  machines: LaundryMachine[] = [];
  machines$: Observable<LaundryMachine[]> = timer(0, 60000).pipe(
    switchMap(v =>
      // create inner observable to continue outer observable on errors
      of(v).pipe(
        switchMap(() => this.washingService.getAllMachines()),
        catchError(err => {
          console.error(err);
          return of(this.machines);
        })
      )
    ),
    distinctUntilChanged(isEqual)
  );

  loadingNetworkStatus = true;
  networkStatus$ = this.internetService.networkStatus().pipe(finalize(() => (this.loadingNetworkStatus = false)));

  balances$: Observable<TransactionBookWithTransaction[]> = this.transactionService.transactionBooks().pipe(
    switchMap(transactionBooks =>
      forkJoin(
        transactionBooks.map(transactionBook =>
          this.transactionService
            .transactions(transactionBook.id, dayjs(), undefined, {
              page: 0,
              size: Number.MAX_SAFE_INTEGER,
              sort: ['valueDate,asc', 'id,asc'],
            })
            .pipe(
              map((res: HttpResponse<InternalTransaction[]>) => res.body),
              filter(isPresent),
              map((transactions: InternalTransaction[]) => this.findFirstRelevantTransaction(transactions)),
              map((transaction: InternalTransaction | null) => ({ transactionBook, transaction }))
            )
        )
      )
    )
  );

  loadingTime = true;
  time$ = this.timesheetService.getMyTimesheets().pipe(
    map(timesheets => timesheets.reduce((s, t) => t.time + s, 0)),
    map(time => time * 1000),
    finalize(() => (this.loadingTime = false)),
    shareReplay(1)
  );

  constructor(
    private washingService: WashingService,
    private internetService: InternetService,
    private transactionService: TransactionService,
    public mediaService: MediaService,
    private accountService: AccountService,
    private timesheetService: TimesheetService
  ) {}

  get isAdmin(): boolean {
    return this.accountService.hasAnyAuthority(Authority.ADMIN);
  }

  private findFirstRelevantTransaction(transactions: InternalTransaction[]): InternalTransaction | null {
    for (const transaction of transactions) {
      if (transaction.balanceAfter! < 0) {
        return transaction;
      }
    }
    return last(transactions) ?? null;
  }
}
