import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheetTimer, getTimesheetTimerIdentifier } from '../timesheet-timer.model';

export type EntityResponseType = HttpResponse<ITimesheetTimer>;
export type EntityArrayResponseType = HttpResponse<ITimesheetTimer[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetTimerService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-timers');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheetTimer: ITimesheetTimer): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTimer);
    return this.http
      .post<ITimesheetTimer>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(timesheetTimer: ITimesheetTimer): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTimer);
    return this.http
      .put<ITimesheetTimer>(`${this.resourceUrl}/${getTimesheetTimerIdentifier(timesheetTimer) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(timesheetTimer: ITimesheetTimer): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTimer);
    return this.http
      .patch<ITimesheetTimer>(`${this.resourceUrl}/${getTimesheetTimerIdentifier(timesheetTimer) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITimesheetTimer>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetTimer[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetTimerToCollectionIfMissing(
    timesheetTimerCollection: ITimesheetTimer[],
    ...timesheetTimersToCheck: (ITimesheetTimer | null | undefined)[]
  ): ITimesheetTimer[] {
    const timesheetTimers: ITimesheetTimer[] = timesheetTimersToCheck.filter(isPresent);
    if (timesheetTimers.length > 0) {
      const timesheetTimerCollectionIdentifiers = timesheetTimerCollection.map(
        timesheetTimerItem => getTimesheetTimerIdentifier(timesheetTimerItem)!
      );
      const timesheetTimersToAdd = timesheetTimers.filter(timesheetTimerItem => {
        const timesheetTimerIdentifier = getTimesheetTimerIdentifier(timesheetTimerItem);
        if (timesheetTimerIdentifier == null || timesheetTimerCollectionIdentifiers.includes(timesheetTimerIdentifier)) {
          return false;
        }
        timesheetTimerCollectionIdentifiers.push(timesheetTimerIdentifier);
        return true;
      });
      return [...timesheetTimersToAdd, ...timesheetTimerCollection];
    }
    return timesheetTimerCollection;
  }

  protected convertDateFromClient(timesheetTimer: ITimesheetTimer): ITimesheetTimer {
    return Object.assign({}, timesheetTimer, {
      start: timesheetTimer.start?.isValid() ? timesheetTimer.start.toJSON() : undefined,
      pauseStart: timesheetTimer.pauseStart?.isValid() ? timesheetTimer.pauseStart.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.start = res.body.start ? dayjs(res.body.start) : undefined;
      res.body.pauseStart = res.body.pauseStart ? dayjs(res.body.pauseStart) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((timesheetTimer: ITimesheetTimer) => {
        timesheetTimer.start = timesheetTimer.start ? dayjs(timesheetTimer.start) : undefined;
        timesheetTimer.pauseStart = timesheetTimer.pauseStart ? dayjs(timesheetTimer.pauseStart) : undefined;
      });
    }
    return res;
  }
}
