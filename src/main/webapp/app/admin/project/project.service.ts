import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { TimesheetProject } from '../../services/timesheet/timesheet.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheet-projects');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAll(): Observable<TimesheetProject[]> {
    return this.http.get<TimesheetProject[]>(this.resourceUrl);
  }

  get(id: number): Observable<TimesheetProject> {
    return this.http.get<TimesheetProject>(`${this.resourceUrl}/${id}`);
  }
}
