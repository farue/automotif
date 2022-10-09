import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateTimesheetTimeDTO, ITimesheet, ITimesheetProject, ITimesheetTask, ITimesheetTime, ITimesheetTimer } from './timesheet.model';
import dayjs from 'dayjs/esm';
import { createRequestOption } from '../../core/request/request-util';
import { map, tap } from 'rxjs/operators';
import { ApplicationConfigService } from '../../core/config/application-config.service';

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/me/timesheets');
  protected timesResourceUrl = this.applicationConfigService.getEndpointFor('api/me/times');

  public timePreset: ITimesheetTime | null = null;

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getMyTimesheets(): Observable<ITimesheet[]> {
    return this.http.get<ITimesheet[]>(this.resourceUrl);
  }

  getTimesheet(id: number): Observable<ITimesheet> {
    return this.http.get<ITimesheet>(`${this.resourceUrl}/${id}`);
  }

  getTimesheetTime(id: number): Observable<ITimesheetTime> {
    return this.http.get<ITimesheetTime>(`${this.timesResourceUrl}/${id}`).pipe(tap(time => this.convertTimeFromServer(time)));
  }

  getTimesheetTimes(timesheet: ITimesheet, req?: any): Observable<HttpResponse<ITimesheetTime[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<ITimesheetTime[]>(`${this.resourceUrl}/${String(timesheet.id)}/times`, { params: options, observe: 'response' })
      .pipe(map((res: HttpResponse<ITimesheetTime[]>) => this.convertDateArrayFromServer(res)));
  }

  createTimesheetTime(timesheetId: number, time: CreateTimesheetTimeDTO): Observable<ITimesheetTime> {
    const copy = this.convertDateFromClient(time);
    return this.http.post<ITimesheetTime>(`${this.resourceUrl}/${String(timesheetId)}/times`, copy);
  }

  updateTimesheetTime(timesheetId: number, timeId: number, time: CreateTimesheetTimeDTO): Observable<ITimesheetTime> {
    const copy = this.convertDateFromClient(time);
    return this.http.put<ITimesheetTime>(`${this.resourceUrl}/${String(timesheetId)}/times/${String(timeId)}`, copy);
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

  getTimer(): Observable<ITimesheetTimer> {
    return this.http.get<ITimesheetTimer>(`${this.resourceUrl}/timer`).pipe(tap(timer => this.convertTimerFromServer(timer)));
  }

  startTimer(): Observable<ITimesheetTimer> {
    return this.http.post<ITimesheetTimer>(`${this.resourceUrl}/timer/start`, null).pipe(tap(timer => this.convertTimerFromServer(timer)));
  }

  pauseTimer(): Observable<ITimesheetTimer> {
    return this.http.post<ITimesheetTimer>(`${this.resourceUrl}/timer/pause`, null).pipe(tap(timer => this.convertTimerFromServer(timer)));
  }

  unpauseTimer(): Observable<ITimesheetTimer> {
    return this.http
      .post<ITimesheetTimer>(`${this.resourceUrl}/timer/unpause`, null)
      .pipe(tap(timer => this.convertTimerFromServer(timer)));
  }

  deleteTimer(): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/timer`);
  }

  protected convertDateArrayFromServer(res: HttpResponse<ITimesheetTime[]>): HttpResponse<ITimesheetTime[]> {
    if (res.body) {
      res.body.forEach((timesheetTime: ITimesheetTime) => {
        timesheetTime.start = timesheetTime.start ? dayjs(timesheetTime.start) : undefined;
        timesheetTime.end = timesheetTime.end ? dayjs(timesheetTime.end) : undefined;
      });
    }
    return res;
  }

  protected convertTimerFromServer(timer: ITimesheetTimer | null): void {
    if (timer) {
      timer.start = timer.start ? dayjs(timer.start) : undefined;
      timer.pauseStart = timer.pauseStart ? dayjs(timer.pauseStart) : undefined;
    }
  }

  protected convertTimeFromServer(time: ITimesheetTime | null): void {
    if (time) {
      time.start = time.start ? dayjs(time.start) : undefined;
      time.end = time.end ? dayjs(time.end) : undefined;
    }
  }

  protected convertDateFromClient(time: CreateTimesheetTimeDTO): CreateTimesheetTimeDTO;
  protected convertDateFromClient(time: ITimesheetTime): ITimesheetTime;
  protected convertDateFromClient(time: ITimesheetTime | CreateTimesheetTimeDTO): ITimesheetTime | CreateTimesheetTimeDTO {
    return Object.assign({}, time, {
      start: time.start?.isValid() ? time.start.toJSON() : undefined,
      end: time.end?.isValid() ? time.end.toJSON() : undefined,
    });
  }
}
