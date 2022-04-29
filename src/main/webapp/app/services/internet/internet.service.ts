import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { toDate } from '../../core/util/date-util';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Injectable } from '@angular/core';
import { NetworkStatus } from './internet.model';

@Injectable({ providedIn: 'root' })
export class InternetService {
  public myResourceUrl = this.applicationConfigService.getEndpointFor('api/me');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  networkStatus(): Observable<NetworkStatus> {
    return this.http.get<NetworkStatus>(`${this.myResourceUrl}/network/status`).pipe(tap(res => (res.lastUpdate = toDate(res.lastUpdate))));
  }

  updateAndGetNetworkStatus(): Observable<NetworkStatus> {
    return this.http
      .post<NetworkStatus>(`${this.myResourceUrl}/network/update`, null)
      .pipe(tap(res => (res.lastUpdate = toDate(res.lastUpdate))));
  }
}
