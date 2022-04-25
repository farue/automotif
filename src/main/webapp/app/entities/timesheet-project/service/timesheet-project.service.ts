import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheetProject, getTimesheetProjectIdentifier } from '../timesheet-project.model';

export type EntityResponseType = HttpResponse<ITimesheetProject>;
export type EntityArrayResponseType = HttpResponse<ITimesheetProject[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetProjectService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-projects');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheetProject: ITimesheetProject): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProject);
    return this.http
      .post<ITimesheetProject>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(timesheetProject: ITimesheetProject): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProject);
    return this.http
      .put<ITimesheetProject>(`${this.resourceUrl}/${getTimesheetProjectIdentifier(timesheetProject) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(timesheetProject: ITimesheetProject): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProject);
    return this.http
      .patch<ITimesheetProject>(`${this.resourceUrl}/${getTimesheetProjectIdentifier(timesheetProject) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITimesheetProject>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetProject[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetProjectToCollectionIfMissing(
    timesheetProjectCollection: ITimesheetProject[],
    ...timesheetProjectsToCheck: (ITimesheetProject | null | undefined)[]
  ): ITimesheetProject[] {
    const timesheetProjects: ITimesheetProject[] = timesheetProjectsToCheck.filter(isPresent);
    if (timesheetProjects.length > 0) {
      const timesheetProjectCollectionIdentifiers = timesheetProjectCollection.map(
        timesheetProjectItem => getTimesheetProjectIdentifier(timesheetProjectItem)!
      );
      const timesheetProjectsToAdd = timesheetProjects.filter(timesheetProjectItem => {
        const timesheetProjectIdentifier = getTimesheetProjectIdentifier(timesheetProjectItem);
        if (timesheetProjectIdentifier == null || timesheetProjectCollectionIdentifiers.includes(timesheetProjectIdentifier)) {
          return false;
        }
        timesheetProjectCollectionIdentifiers.push(timesheetProjectIdentifier);
        return true;
      });
      return [...timesheetProjectsToAdd, ...timesheetProjectCollection];
    }
    return timesheetProjectCollection;
  }

  protected convertDateFromClient(timesheetProject: ITimesheetProject): ITimesheetProject {
    return Object.assign({}, timesheetProject, {
      start: timesheetProject.start?.isValid() ? timesheetProject.start.toJSON() : undefined,
      end: timesheetProject.end?.isValid() ? timesheetProject.end.toJSON() : undefined,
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
      res.body.forEach((timesheetProject: ITimesheetProject) => {
        timesheetProject.start = timesheetProject.start ? dayjs(timesheetProject.start) : undefined;
        timesheetProject.end = timesheetProject.end ? dayjs(timesheetProject.end) : undefined;
      });
    }
    return res;
  }
}
