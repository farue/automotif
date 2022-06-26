import { Injectable } from '@angular/core';
import { Membership } from './members.model';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { toDate } from '../../core/util/date-util';

@Injectable({ providedIn: 'root' })
export class MembersService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/memberships');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  get(): Observable<Membership[]> {
    return this.http.get<Membership[]>(this.resourceUrl).pipe(
      tap(memberships =>
        memberships.forEach(membership => {
          membership.lease.start = toDate(membership.lease.start);
          membership.lease.end = toDate(membership.lease.end);
        })
      )
    );
  }
}
