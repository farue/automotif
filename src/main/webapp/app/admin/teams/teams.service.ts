import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { Team } from './teams.model';

@Injectable({ providedIn: 'root' })
export class TeamsService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/teams');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getAll(): Observable<Team[]> {
    return this.http.get<Team[]>(this.resourceUrl);
  }

  get(id: number): Observable<Team> {
    return this.http.get<Team>(`${this.resourceUrl}/${id}`);
  }
}
