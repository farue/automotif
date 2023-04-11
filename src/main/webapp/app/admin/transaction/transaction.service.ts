import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { ITransaction } from '../../shared/models/transaction.model';
import { createRequestOption, PaginationParams } from '../../core/request/request-util';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private resourceUrl = this.applicationConfigService.getEndpointFor('api');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  getTransactions(id: number, pagination: PaginationParams): Observable<HttpResponse<ITransaction[]>> {
    const params = createRequestOption(pagination);
    return this.http.get<ITransaction[]>(`${this.resourceUrl}/transaction-books/${id}/transactions`, { observe: 'response', params });
  }

  reverse(id: number): Observable<void> {
    return this.http.post<void>(`${this.resourceUrl}/internal-transactions/${id}/reverse`, null);
  }
}
