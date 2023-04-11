import { Component, OnDestroy, OnInit } from '@angular/core';
import { PAGE_SIZE_OPTIONS, SORT } from 'app/config/pagination.constants';
import { TransactionService } from './transaction.service';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { ITransactionOverview } from '../../shared/models/transaction.model';
import { TranslateService } from '@ngx-translate/core';
import { PageEvent } from '@angular/material/paginator';
import { isEqual } from 'lodash-es';

@Component({
  selector: 'jhi-service-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.scss'],
})
export class TransactionComponent implements OnInit, OnDestroy {
  private readonly defaultPageIndex = 0;
  private readonly defaultItemsPerPage = 10;
  private readonly defaultSort = ['valueDate,desc', 'id,desc'];

  subscriptions: Subscription[] = [];

  result?: ITransactionOverview | null;

  isLoading = false;
  error = false;
  pageSizeOptions = PAGE_SIZE_OPTIONS;
  totalItems = 0;
  itemsPerPage?: number;
  page?: number;
  sort?: string[];

  purpose$: Observable<string> = this.transactionService.loadPurpose();

  constructor(
    private transactionService: TransactionService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    public translateService: TranslateService
  ) {}

  ngOnInit(): void {
    this.initRoutePagination();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  onPageEvent(ev: PageEvent): void {
    this.page = ev.pageIndex;
    this.itemsPerPage = ev.pageSize;
    this.loadPage();
  }

  loadPage(navigate = true): void {
    this.isLoading = true;
    this.error = false;

    this.transactionService
      .query({
        page: this.page ?? this.defaultPageIndex,
        size: this.itemsPerPage ?? this.defaultItemsPerPage,
        sort: this.sort ?? this.defaultSort,
      })
      .subscribe({
        next: (res: HttpResponse<ITransactionOverview>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers);
          if (navigate) {
            this.updateUrlPaginationParams();
          }
        },
        error: () => {
          this.isLoading = false;
          this.onError();
        },
      });
  }

  private initRoutePagination(): void {
    const subscription = this.activatedRoute.queryParamMap.subscribe(params => {
      const pageParam = params.get('page');
      const sizeParam = params.get('size');
      const sortParam = params.getAll(SORT);

      const page = Number(pageParam ?? this.defaultPageIndex);
      const size = Number(sizeParam ?? this.defaultItemsPerPage);
      const sort = sortParam.length === 0 && this.defaultSort.length > 0 ? this.defaultSort : sortParam;

      if (page !== this.page || size !== this.itemsPerPage || !isEqual(sort, this.sort)) {
        this.page = page;
        this.itemsPerPage = size;
        this.sort = sort;
        const navigate = pageParam == null || sizeParam == null || (sortParam.length === 0 && this.defaultSort.length > 0);
        this.loadPage(navigate);
      }
    });
    this.subscriptions.push(subscription);
  }

  private onSuccess(data: ITransactionOverview | null, headers: HttpHeaders): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.result = data;
  }

  private onError(): void {
    this.error = true;
  }

  private updateUrlPaginationParams(): void {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.sort,
      },
      replaceUrl: true,
    });
  }
}
