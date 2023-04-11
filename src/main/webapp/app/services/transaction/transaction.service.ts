import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createRequestOption } from 'app/core/request/request-util';
import { Pagination } from 'app/core/request/request.model';
import { InternalTransaction, ITransaction, ITransactionOverview, TransactionBook } from '../../shared/models/transaction.model';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { dateToString } from '../../core/util/date-util';

export type EntityResponseType = HttpResponse<ITransactionOverview>;

@Injectable({ providedIn: 'root' })
export class TransactionService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/transaction-books');
  public myResourceUrl = this.applicationConfigService.getEndpointFor('api/me');

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  query(req?: Pagination): Observable<HttpResponse<ITransactionOverview>> {
    const options = createRequestOption(req);
    return this.http
      .get<ITransactionOverview>(`${this.resourceUrl}/overview`, { params: options, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  loadPurpose(): Observable<string> {
    return this.http.get(`${this.resourceUrl}/purpose`, { responseType: 'text' });
  }

  transactionBooks(): Observable<TransactionBook[]> {
    return this.http.get<TransactionBook[]>(`${this.myResourceUrl}/transaction-books`);
  }

  transactions(id: number, from?: dayjs.Dayjs, until?: dayjs.Dayjs, req?: Pagination): Observable<HttpResponse<InternalTransaction[]>> {
    let options = createRequestOption(req);
    if (from) {
      options = options.set('from', dateToString(from));
    }
    if (until) {
      options = options.set('until', dateToString(until));
    }
    return this.http.get<InternalTransaction[]>(`${this.myResourceUrl}/transaction-books/${id}/transactions`, {
      params: options,
      observe: 'response',
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body?.transactions) {
      res.body.transactions.forEach((transaction: ITransaction) => {
        transaction.bookingDate = transaction.bookingDate ? dayjs(transaction.bookingDate) : undefined;
        transaction.valueDate = transaction.valueDate ? dayjs(transaction.valueDate) : undefined;
      });
    }
    return res;
  }
}
