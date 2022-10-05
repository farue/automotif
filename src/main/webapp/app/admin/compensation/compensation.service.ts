import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { Compensation } from './compensation.model';
import dayjs from 'dayjs/esm';

@Injectable({ providedIn: 'root' })
export class CompensationService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/timesheets/compensation');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAll(earliest: dayjs.Dayjs, latest: dayjs.Dayjs): Observable<Compensation[]> {
    const body = { earliest, latest };
    return this.http.post<Compensation[]>(this.resourceUrl, body);
  }
}
