import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheet, getTimesheetIdentifier } from '../timesheet.model';

export type EntityResponseType = HttpResponse<ITimesheet>;
export type EntityArrayResponseType = HttpResponse<ITimesheet[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheets');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheet: ITimesheet): Observable<EntityResponseType> {
    return this.http.post<ITimesheet>(this.resourceUrl, timesheet, { observe: 'response' });
  }

  update(timesheet: ITimesheet): Observable<EntityResponseType> {
    return this.http.put<ITimesheet>(`${this.resourceUrl}/${getTimesheetIdentifier(timesheet) as number}`, timesheet, {
      observe: 'response',
    });
  }

  partialUpdate(timesheet: ITimesheet): Observable<EntityResponseType> {
    return this.http.patch<ITimesheet>(`${this.resourceUrl}/${getTimesheetIdentifier(timesheet) as number}`, timesheet, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITimesheet>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITimesheet[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetToCollectionIfMissing(
    timesheetCollection: ITimesheet[],
    ...timesheetsToCheck: (ITimesheet | null | undefined)[]
  ): ITimesheet[] {
    const timesheets: ITimesheet[] = timesheetsToCheck.filter(isPresent);
    if (timesheets.length > 0) {
      const timesheetCollectionIdentifiers = timesheetCollection.map(timesheetItem => getTimesheetIdentifier(timesheetItem)!);
      const timesheetsToAdd = timesheets.filter(timesheetItem => {
        const timesheetIdentifier = getTimesheetIdentifier(timesheetItem);
        if (timesheetIdentifier == null || timesheetCollectionIdentifiers.includes(timesheetIdentifier)) {
          return false;
        }
        timesheetCollectionIdentifiers.push(timesheetIdentifier);
        return true;
      });
      return [...timesheetsToAdd, ...timesheetCollection];
    }
    return timesheetCollection;
  }
}
