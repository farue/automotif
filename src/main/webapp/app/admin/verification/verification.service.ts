import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { Verification } from './verification.model';

@Injectable({ providedIn: 'root' })
export class VerificationService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api/admin');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  // Method to get unverified users
  getUnverifiedUsers(): Observable<Verification[]> {
    return this.http.get<Verification[]>(`${this.resourceUrl}/unverified`);
  }
}
