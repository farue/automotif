import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TeamMembership } from './team-membership.model';
import { ApplicationConfigService } from '../../../core/config/application-config.service';

@Injectable({ providedIn: 'root' })
export class TeamMembershipService {
  private resourceUrl: string = this.applicationConfigService.getEndpointFor('api/admin/teams');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  get(id: number): Observable<TeamMembership[]> {
    return this.http.get<TeamMembership[]>(`${this.resourceUrl}/${id}/members`);
  }
}
