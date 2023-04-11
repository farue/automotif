import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ITransaction } from '../../shared/models/transaction.model';
import { Subscription } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { TransactionService } from './transaction.service';
import { PageEvent } from '@angular/material/paginator';
import { MtxDialog } from '@ng-matero/extensions/dialog';
import { Sort } from '@angular/material/sort';
import { mixinPagination } from '../../shared/mixin/pagination';

export const _TransactionMixin = mixinPagination(
  class {
    constructor(public router: Router, public activatedRoute: ActivatedRoute) {}
  },
  { page: 0, itemsPerPage: 20, sort: ['valueDate,desc', 'id,desc'] }
);

@Component({
  selector: 'jhi-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.scss'],
})
export class TransactionComponent extends _TransactionMixin implements OnInit, OnDestroy {
  transactionBookId?: number;
  transactions: ITransaction[] = [];

  loading = false;
  error = false;

  paramsSubscription?: Subscription;
  queryParamSubscription?: Subscription;

  constructor(
    router: Router,
    activatedRoute: ActivatedRoute,
    private transactionService: TransactionService,
    private mtxDialog: MtxDialog
  ) {
    super(router, activatedRoute);
  }

  ngOnInit(): void {
    this.transactionBookId = Number(this.activatedRoute.snapshot.params.transactionBookId);
    this.queryParamSubscription = this.activatedRoute.queryParamMap.subscribe(params => {
      this.updatePaginationFromUrl(params);
      this.loadPage();
    });
  }

  ngOnDestroy(): void {
    this.paramsSubscription?.unsubscribe();
    this.queryParamSubscription?.unsubscribe();
  }

  onPageEvent(ev: PageEvent): void {
    this.updatePaginationFromPageEvent(ev);
    this.updateUrlPaginationParams();
  }

  onSortChange(ev: Sort): void {
    this.sort = [ev.active + ',' + ev.direction];
    this.page = 0;
    this.updateUrlPaginationParams();
  }

  reverse(id: number): void {
    this.mtxDialog.confirm('Reverse Transaction', 'Are you sure you want to reverse this transaction?', () => {
      this.doReverse(id);
    });
  }

  private doReverse(id: number): void {
    this.loading = true;
    this.error = false;

    this.transactionService.reverse(id).subscribe({
      next: () => {
        this.loading = false;
        this.loadPage();
      },
      error: () => (this.error = true),
    });
  }

  loadPage(): void {
    this.loading = true;
    this.error = false;

    this.transactionService.getTransactions(this.transactionBookId!, this.pagination).subscribe({
      next: (res: HttpResponse<ITransaction[]>) => {
        this.loading = false;
        this.transactions = res.body ?? [];
        this.updateTotalItems(res.headers);
      },
      error: () => {
        this.loading = false;
        this.error = true;
      },
    });
  }
}
