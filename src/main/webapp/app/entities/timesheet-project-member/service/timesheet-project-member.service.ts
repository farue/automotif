import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITimesheetProjectMember, getTimesheetProjectMemberIdentifier } from '../timesheet-project-member.model';

export type EntityResponseType = HttpResponse<ITimesheetProjectMember>;
export type EntityArrayResponseType = HttpResponse<ITimesheetProjectMember[]>;

@Injectable({ providedIn: 'root' })
export class TimesheetProjectMemberService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-project-members');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(timesheetProjectMember: ITimesheetProjectMember): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProjectMember);
    return this.http
      .post<ITimesheetProjectMember>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(timesheetProjectMember: ITimesheetProjectMember): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProjectMember);
    return this.http
      .put<ITimesheetProjectMember>(`${this.resourceUrl}/${getTimesheetProjectMemberIdentifier(timesheetProjectMember) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(timesheetProjectMember: ITimesheetProjectMember): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(timesheetProjectMember);
    return this.http
      .patch<ITimesheetProjectMember>(
        `${this.resourceUrl}/${getTimesheetProjectMemberIdentifier(timesheetProjectMember) as number}`,
        copy,
        { observe: 'response' }
      )
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITimesheetProjectMember>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetProjectMember[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTimesheetProjectMemberToCollectionIfMissing(
    timesheetProjectMemberCollection: ITimesheetProjectMember[],
    ...timesheetProjectMembersToCheck: (ITimesheetProjectMember | null | undefined)[]
  ): ITimesheetProjectMember[] {
    const timesheetProjectMembers: ITimesheetProjectMember[] = timesheetProjectMembersToCheck.filter(isPresent);
    if (timesheetProjectMembers.length > 0) {
      const timesheetProjectMemberCollectionIdentifiers = timesheetProjectMemberCollection.map(
        timesheetProjectMemberItem => getTimesheetProjectMemberIdentifier(timesheetProjectMemberItem)!
      );
      const timesheetProjectMembersToAdd = timesheetProjectMembers.filter(timesheetProjectMemberItem => {
        const timesheetProjectMemberIdentifier = getTimesheetProjectMemberIdentifier(timesheetProjectMemberItem);
        if (
          timesheetProjectMemberIdentifier == null ||
          timesheetProjectMemberCollectionIdentifiers.includes(timesheetProjectMemberIdentifier)
        ) {
          return false;
        }
        timesheetProjectMemberCollectionIdentifiers.push(timesheetProjectMemberIdentifier);
        return true;
      });
      return [...timesheetProjectMembersToAdd, ...timesheetProjectMemberCollection];
    }
    return timesheetProjectMemberCollection;
  }

  protected convertDateFromClient(timesheetProjectMember: ITimesheetProjectMember): ITimesheetProjectMember {
    return Object.assign({}, timesheetProjectMember, {
      start: timesheetProjectMember.start?.isValid() ? timesheetProjectMember.start.toJSON() : undefined,
      end: timesheetProjectMember.end?.isValid() ? timesheetProjectMember.end.toJSON() : undefined,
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
      res.body.forEach((timesheetProjectMember: ITimesheetProjectMember) => {
        timesheetProjectMember.start = timesheetProjectMember.start ? dayjs(timesheetProjectMember.start) : undefined;
        timesheetProjectMember.end = timesheetProjectMember.end ? dayjs(timesheetProjectMember.end) : undefined;
      });
    }
    return res;
  }
}
