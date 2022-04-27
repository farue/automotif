import { Component, OnDestroy, OnInit } from '@angular/core';
import { ITimesheetTime } from '../../../entities/timesheet-time/timesheet-time.model';
import dayjs from 'dayjs/esm';
import { MediaService } from '../../../shared/service/media.service';
import plugin from 'dayjs/plugin/duration';
import { filter, identity, Subscription } from 'rxjs';
import { BreakpointObserver } from '@angular/cdk/layout';
import { ITimesheet } from '../../../entities/timesheet/timesheet.model';
import { TimesheetService } from '../timesheet.service';
import { PAGE_SIZE_OPTIONS, SORT } from '../../../config/pagination.constants';
import { PageEvent } from '@angular/material/paginator';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { isEqual } from 'lodash-es';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { tap } from 'rxjs/operators';
import { MtxDialog } from '@ng-matero/extensions/dialog';

@Component({
  selector: 'jhi-timesheet-times',
  templateUrl: './timesheet-times.component.html',
  styleUrls: ['./timesheet-times.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class TimesheetTimesComponent implements OnInit, OnDestroy {
  private readonly defaultPageIndex = 0;
  private readonly defaultItemsPerPage = 20;
  private readonly defaultSort = ['start,desc', 'id,desc'];

  timesheet?: ITimesheet;

  times: ITimesheetTime[] = [];

  isLoading = false;
  error = false;
  pageSizeOptions = PAGE_SIZE_OPTIONS;
  totalItems = 0;
  itemsPerPage?: number;
  page?: number;
  sort?: string[];

  actionColumns = ['edit', 'delete'];
  columnsXs = ['project', 'task', 'startDate', 'effectiveTime', 'description', ...this.actionColumns];
  columnsSm = ['project', 'task', 'startDate', 'pause', 'effectiveTime', 'description', ...this.actionColumns];
  columnsMd = ['project', 'task', 'start', 'end', 'pause', 'effectiveTime', 'description', ...this.actionColumns];
  columnsLg = ['project', 'task', 'start', 'end', 'pause', 'factor', 'constant', 'effectiveTime', 'description', ...this.actionColumns];
  columns = this.columnsLg;

  expandedElement: ITimesheetTime | null = null;

  subscriptions: Subscription[] = [];
  paginationSubscription?: Subscription;

  constructor(
    private timesheetService: TimesheetService,
    private mtxDialog: MtxDialog,
    private mediaService: MediaService,
    private breakpointObserver: BreakpointObserver,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscriptions.push(this.mediaService.isXs$.pipe(filter(identity)).subscribe(() => (this.columns = this.columnsXs)));
    this.subscriptions.push(this.mediaService.isSm$.pipe(filter(identity)).subscribe(() => (this.columns = this.columnsSm)));
    this.subscriptions.push(this.mediaService.isMd$.pipe(filter(identity)).subscribe(() => (this.columns = this.columnsMd)));
    this.subscriptions.push(this.mediaService.isGtMd$.pipe(filter(identity)).subscribe(() => (this.columns = this.columnsLg)));

    this.activatedRoute.data
      .pipe(
        tap(({ timesheet }) => {
          this.timesheet = timesheet;
        }),
        tap(() => this.initRoutePagination())
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(s => s.unsubscribe());
    this.paginationSubscription?.unsubscribe();
  }

  calculateWorkedDuration(timesheetTime: ITimesheetTime): plugin.Duration | null {
    if (timesheetTime.start && timesheetTime.end) {
      const workedMs = timesheetTime.end.diff(timesheetTime.start) - (timesheetTime.pause ?? 0) * 1000;
      return dayjs.duration(workedMs);
    }
    return dayjs.duration(0);
  }

  formatDate(date?: dayjs.Dayjs | null): string | null {
    if (!date) {
      return null;
    }
    return date.format();
  }

  onPageEvent(ev: PageEvent): void {
    this.page = ev.pageIndex;
    this.itemsPerPage = ev.pageSize;
    this.loadPage();
  }

  loadPage(navigate = true): void {
    this.isLoading = true;
    this.error = false;

    if (!this.timesheet) {
      this.times = [];
      return;
    }

    this.timesheetService
      .getTimesheetTimes(this.timesheet, {
        page: this.page ?? this.defaultPageIndex,
        size: this.itemsPerPage ?? this.defaultItemsPerPage,
        sort: this.sort ?? this.defaultSort,
      })
      .subscribe({
        next: (res: HttpResponse<ITimesheetTime[]>) => {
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

  onDelete(item: ITimesheetTime): void {
    this.mtxDialog.confirm(
      'Confirm delete',
      'Do you really want to delete this time entry?',
      () => {
        this.timesheetService
          .delete(this.timesheet!, item)
          .pipe(tap(() => this.loadPage(false)))
          .subscribe();
      },
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      () => {}
    );
  }

  private initRoutePagination(): void {
    this.paginationSubscription = this.activatedRoute.queryParamMap.subscribe(params => {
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
  }

  private onSuccess(data: ITimesheetTime[] | null, headers: HttpHeaders): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.times = data ?? [];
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
