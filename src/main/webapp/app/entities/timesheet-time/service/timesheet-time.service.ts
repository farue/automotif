import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheetTime, getTimesheetTimeIdentifier } from '../timesheet-time.model';

export type EntityResponseType = HttpResponse<ITimesheetTime>;
export type EntityArrayResponseType = HttpResponse<ITimesheetTime[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetTimeService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-times');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheetTime: ITimesheetTime): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTime);
    return this.http
      .post<ITimesheetTime>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(timesheetTime: ITimesheetTime): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTime);
    return this.http
      .put<ITimesheetTime>(`${this.resourceUrl}/${getTimesheetTimeIdentifier(timesheetTime) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(timesheetTime: ITimesheetTime): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetTime);
    return this.http
      .patch<ITimesheetTime>(`${this.resourceUrl}/${getTimesheetTimeIdentifier(timesheetTime) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITimesheetTime>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetTime[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetTimeToCollectionIfMissing(
    timesheetTimeCollection: ITimesheetTime[],
    ...timesheetTimesToCheck: (ITimesheetTime | null | undefined)[]
  ): ITimesheetTime[] {
    const timesheetTimes: ITimesheetTime[] = timesheetTimesToCheck.filter(isPresent);
    if (timesheetTimes.length > 0) {
      const timesheetTimeCollectionIdentifiers = timesheetTimeCollection.map(
        timesheetTimeItem => getTimesheetTimeIdentifier(timesheetTimeItem)!
      );
      const timesheetTimesToAdd = timesheetTimes.filter(timesheetTimeItem => {
        const timesheetTimeIdentifier = getTimesheetTimeIdentifier(timesheetTimeItem);
        if (timesheetTimeIdentifier == null || timesheetTimeCollectionIdentifiers.includes(timesheetTimeIdentifier)) {
          return false;
        }
        timesheetTimeCollectionIdentifiers.push(timesheetTimeIdentifier);
        return true;
      });
      return [...timesheetTimesToAdd, ...timesheetTimeCollection];
    }
    return timesheetTimeCollection;
  }

  protected convertDateFromClient(timesheetTime: ITimesheetTime): ITimesheetTime {
    return Object.assign({}, timesheetTime, {
      start: timesheetTime.start?.isValid() ? timesheetTime.start.toJSON() : undefined,
      end: timesheetTime.end?.isValid() ? timesheetTime.end.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.start = res.body.start ? dayjs(res.body.start) : undefined;
      res.body.end = res.body.end ? dayjs(res.body.end) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((timesheetTime: ITimesheetTime) => {
        timesheetTime.start = timesheetTime.start ? dayjs(timesheetTime.start) : undefined;
        timesheetTime.end = timesheetTime.end ? dayjs(timesheetTime.end) : undefined;
      });
    }
    return res;
  }
}
