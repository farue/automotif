import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheetTask, getTimesheetTaskIdentifier } from '../timesheet-task.model';

export type EntityResponseType = HttpResponse<ITimesheetTask>;
export type EntityArrayResponseType = HttpResponse<ITimesheetTask[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetTaskService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-tasks');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheetTask: ITimesheetTask): Observable<EntityResponseType> {
    return this.http.post<ITimesheetTask>(this.resourceUrl, timesheetTask, { observe: 'response' });
  }

  update(timesheetTask: ITimesheetTask): Observable<EntityResponseType> {
    return this.http.put<ITimesheetTask>(`${this.resourceUrl}/${getTimesheetTaskIdentifier(timesheetTask) as number}`, timesheetTask, {
      observe: 'response',
    });
  }

  partialUpdate(timesheetTask: ITimesheetTask): Observable<EntityResponseType> {
    return this.http.patch<ITimesheetTask>(`${this.resourceUrl}/${getTimesheetTaskIdentifier(timesheetTask) as number}`, timesheetTask, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITimesheetTask>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITimesheetTask[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetTaskToCollectionIfMissing(
    timesheetTaskCollection: ITimesheetTask[],
    ...timesheetTasksToCheck: (ITimesheetTask | null | undefined)[]
  ): ITimesheetTask[] {
    const timesheetTasks: ITimesheetTask[] = timesheetTasksToCheck.filter(isPresent);
    if (timesheetTasks.length > 0) {
      const timesheetTaskCollectionIdentifiers = timesheetTaskCollection.map(
        timesheetTaskItem => getTimesheetTaskIdentifier(timesheetTaskItem)!
      );
      const timesheetTasksToAdd = timesheetTasks.filter(timesheetTaskItem => {
        const timesheetTaskIdentifier = getTimesheetTaskIdentifier(timesheetTaskItem);
        if (timesheetTaskIdentifier == null || timesheetTaskCollectionIdentifiers.includes(timesheetTaskIdentifier)) {
          return false;
        }
        timesheetTaskCollectionIdentifiers.push(timesheetTaskIdentifier);
        return true;
      });
      return [...timesheetTasksToAdd, ...timesheetTaskCollection];
    }
    return timesheetTaskCollection;
  }
}
