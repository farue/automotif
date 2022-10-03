import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { Timesheet } from '../../services/timesheet/timesheet.model';

@Injectable({
  providedIn: 'root',
})
export class TimesheetService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/timesheets');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAll(): Observable<Timesheet[]> {
    return this.http.get<Timesheet[]>(this.resourceUrl);
  }

  get(id: number): Observable<Timesheet> {
    return this.http.get<Timesheet>(`${this.resourceUrl}/${id}`);
  }
}
