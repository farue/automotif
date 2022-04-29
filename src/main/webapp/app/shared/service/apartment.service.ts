import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { IApartment } from '../models/apartment.model';

@Injectable({ providedIn: 'root' })
export class ApartmentService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/apartments');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  getByNr(nr: string): Observable<HttpResponse<IApartment>> {
    return this.http.get<IApartment>(`${this.resourceUrl}/nr=${nr}`, { observe: 'response' });
  }
}
