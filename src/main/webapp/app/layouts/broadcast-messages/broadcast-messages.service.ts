import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { Observable } from 'rxjs';
import { BroadcastMessage } from './broadcast-messages.model';

@Injectable({ providedIn: 'root' })
export class BroadcastMessagesService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/public');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getBroadcastMessages(): Observable<BroadcastMessage[]> {
    return this.http.get<BroadcastMessage[]>(`${this.resourceUrl}/broadcast-messages`);
  }
}
