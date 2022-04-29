import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { IAdminUser } from '../models/user.model';
import { Tenant } from '../models/tenant.model';
import { Lease } from '../models/lease.model';

@Injectable({ providedIn: 'root' })
export class LoggedInUserService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/me');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  user(): Observable<IAdminUser> {
    return this.http.get<IAdminUser>(this.resourceUrl);
  }

  tenant(): Observable<Tenant> {
    return this.http.get<Tenant>(`${this.resourceUrl}/tenant`);
  }

  lease(): Observable<Lease> {
    return this.http.get<Lease>(`${this.resourceUrl}/lease`);
  }
}
