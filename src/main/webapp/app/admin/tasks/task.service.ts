import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { TimesheetTask } from '../../services/timesheet/timesheet.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-tasks');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAll(): Observable<TimesheetTask[]> {
    return this.http.get<TimesheetTask[]>(this.resourceUrl);
  }

  get(id: number): Observable<TimesheetTask> {
    return this.http.get<TimesheetTask>(`${this.resourceUrl}/${id}`);
  }
}
