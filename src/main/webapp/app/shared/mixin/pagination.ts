import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { Constructor } from '@angular/material/core/common-behaviors/constructor';
import { OnDestroy } from '@angular/core';
import { PAGE_SIZE_OPTIONS, SORT } from '../../config/pagination.constants';
import { isEqual } from 'lodash-es';
import { PaginationParams } from '../../core/request/request-util';

export interface Pagination {
  totalItems: number;
  page: number;
  itemsPerPage: number;
  sort: string[];
  pagination$: Observable<PaginationParams>;
  pageSizeOptions: number[];

  get pagination(): PaginationParams;
  set pagination(pagination: PaginationParams);
  updatePaginationFromPageEvent(pageEvent: PageEvent): void;
  updatePaginationFromUrl(params: ParamMap): void;
  updateUrlPaginationParams(): void;
  updateTotalItems(headers: HttpHeaders): void;
}

export interface HasRouter {
  router: Router;
  activatedRoute: ActivatedRoute;
}

export function mixinPagination<T extends Constructor<HasRouter>>(
  base: T,
  initialPagination = { page: 0, itemsPerPage: 20, sort: ['id,desc'] }
): Constructor<Pagination> & T {
  return class extends base implements OnDestroy {
    totalItems = 0;
    page = initialPagination.page;
    itemsPerPage = initialPagination.itemsPerPage;
    sort: string[] = initialPagination.sort;

    pageSizeOptions = PAGE_SIZE_OPTIONS;

    _pagination$ = new BehaviorSubject<PaginationParams>(this.pagination);
    pagination$ = this._pagination$.asObservable();

    paginationSubscription?: Subscription;

    get pagination(): PaginationParams {
      return {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.sort,
      };
    }

    set pagination(pagination: PaginationParams) {
      this.page = pagination.page ?? this.page;
      this.itemsPerPage = pagination.size ?? this.itemsPerPage;
      this.sort = pagination.sort ?? this.sort;
      this._pagination$.next(this.pagination);
    }

    updatePaginationFromPageEvent(ev: PageEvent): void {
      this.page = ev.pageIndex;
      this.itemsPerPage = ev.pageSize;
      this._pagination$.next(this.pagination);
    }

    updateUrlPaginationParams(): void {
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

    updatePaginationFromUrl(params: ParamMap): boolean {
      const pageParam = params.get('page');
      const sizeParam = params.get('size');
      const sortParam = params.getAll(SORT);

      const page = Number(pageParam ?? initialPagination.page);
      const size = Number(sizeParam ?? initialPagination.itemsPerPage);
      const sort = sortParam.length === 0 && initialPagination.sort.length > 0 ? initialPagination.sort : sortParam;

      if (page !== this.page || size !== this.itemsPerPage || !isEqual(sort, this.sort)) {
        this.page = page;
        this.itemsPerPage = size;
        this.sort = sort;
        this._pagination$.next(this.pagination);
        return true;
      }
      return false;
    }

    updateTotalItems(headers: HttpHeaders): void {
      this.totalItems = Number(headers.get('X-Total-Count'));
    }

    ngOnDestroy(): void {
      this.paginationSubscription?.unsubscribe();
    }

    constructor(...args: any[]) {
      super(...args);
    }
  };
}
