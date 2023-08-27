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

  // Method to delete an unverified user
  deleteUnverifiedUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/unverified/${userId}`);
  }

  // Method to update an unverified user
  updateUnverifiedUser(userId: number): Observable<Verification> {
    return this.http.put<Verification>(`${this.resourceUrl}/unverified/`, userId);
  }
}
