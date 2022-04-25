import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ITimesheet } from '../../entities/timesheet/timesheet.model';
import { ITimesheetTime } from '../../entities/timesheet-time/timesheet-time.model';
import dayjs from 'dayjs/esm';
import { EntityArrayResponseType } from '../../entities/timesheet-time/service/timesheet-time.service';
import { createRequestOption } from '../../core/request/request-util';
import { map, tap } from 'rxjs/operators';
import { ITimesheetProject } from '../../entities/timesheet-project/timesheet-project.model';
import { ITimesheetTask } from '../../entities/timesheet-task/timesheet-task.model';
import { ApplicationConfigService } from '../../core/config/application-config.service';

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/me/timesheets');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getMyTimesheets(): Observable<ITimesheet[]> {
    return this.http.get<ITimesheet[]>(this.resourceUrl);
  }

  getTimesheet(id: number): Observable<ITimesheet> {
    return this.http.get<ITimesheet>(`${this.resourceUrl}/${id}`);
  }

  getTimesheetTimes(timesheet: ITimesheet, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetTime[]>(`${this.resourceUrl}/${String(timesheet.id)}/times`, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  createTimesheetTime(timesheet: ITimesheet, time: ITimesheetTime): Observable<ITimesheetTime> {
    const copy = this.convertDateFromClient(time);
    return this.http.post<ITimesheetTime>(`${this.resourceUrl}/${String(timesheet.id)}/times`, copy);
  }

  getTimesheetProjects(timesheet: ITimesheet): Observable<ITimesheetProject[]> {
    return this.http.get<ITimesheetProject[]>(`${this.resourceUrl}/${String(timesheet.id)}/projects`).pipe(
      tap(projects =>
        projects.forEach(project => {
          project.start = project.start ? dayjs(project.start) : undefined;
          project.end = project.end ? dayjs(project.end) : undefined;
        })
      )
    );
  }

  getTimesheetProjectTasks(timesheet: ITimesheet, project: ITimesheetProject): Observable<ITimesheetTask[]> {
    return this.http.get<ITimesheetTask[]>(`${this.resourceUrl}/${String(timesheet.id)}/projects/${String(project.id)}/tasks`);
  }

  getDescriptions(timesheet: ITimesheet, project: ITimesheetProject): Observable<string[]> {
    return this.http.get<string[]>(`${this.resourceUrl}/${String(timesheet.id)}/projects/${String(project.id)}/descriptions`);
  }

  delete(timesheet: ITimesheet, time: ITimesheetTime): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/${String(timesheet.id)}/times/${String(time.id)}`);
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

  protected convertDateFromClient(timesheetTime: ITimesheetTime): ITimesheetTime {
    return Object.assign({}, timesheetTime, {
      start: timesheetTime.start?.isValid() ? timesheetTime.start.toJSON() : undefined,
      end: timesheetTime.end?.isValid() ? timesheetTime.end.toJSON() : undefined,
    });
  }
}
