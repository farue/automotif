import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import dayjs from 'dayjs/esm';
import { tap } from 'rxjs/operators';
import { toDate } from 'app/core/util/date-util';
import { LaundryMachine, LaundryProgram, WashHistory } from './washing.model';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Pagination } from '../../core/request/request.model';
import { createRequestOption } from '../../core/request/request-util';

export interface ActivateResponse {
  machineId: number;
  activationTimestamp: dayjs.Dayjs;
  endActivationTime: dayjs.Dayjs;
  activationDurationMs: number;
}

@Injectable({ providedIn: 'root' })
export class WashingService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/washing/laundry-machines');
  public myResourceUrl = this.applicationConfigService.getEndpointFor('api/me');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAllMachines(): Observable<LaundryMachine[]> {
    return this.http
      .get<LaundryMachine[]>(this.resourceUrl)
      .pipe(tap((machines: LaundryMachine[]) => machines.forEach(machine => (machine.inUseUntil = toDate(machine.inUseUntil)))));
  }

  getPrograms(machine: LaundryMachine): Observable<LaundryProgram[]> {
    return this.http.get<LaundryProgram[]>(`${this.resourceUrl}/${machine.id}/programs`);
  }

  unlock(machine: LaundryMachine, program: LaundryProgram): Observable<ActivateResponse> {
    const machineId = machine.id;
    const programId = program.id;
    const params = { programId: String(programId) };
    return this.http.post<ActivateResponse>(`${this.resourceUrl}/${machineId}/unlock`, {}, { params }).pipe(
      tap(response => {
        response.activationTimestamp = dayjs(response.activationTimestamp);
        response.endActivationTime = dayjs(response.endActivationTime);
      })
    );
  }

  washHistory(id?: number, req?: Pagination): Observable<HttpResponse<WashHistory[]>> {
    const options = createRequestOption(req);
    const url = `${this.myResourceUrl}/laundry-machines/${id ? String(id) + '/' : ''}history`;
    return this.http.get<WashHistory[]>(url, { params: options, observe: 'response' });
  }

  washProgramSuggestions(id: number): Observable<LaundryProgram[]> {
    return this.http.get<LaundryProgram[]>(`${this.myResourceUrl}/laundry-machines/${String(id)}/suggestions`);
  }
}
