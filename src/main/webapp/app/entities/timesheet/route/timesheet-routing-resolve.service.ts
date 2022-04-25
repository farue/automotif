import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITimesheet, Timesheet } from '../timesheet.model';
import { TimesheetService } from '../service/timesheet.service';

@Injectable({ providedIn: 'root' })
export class TimesheetRoutingResolveService implements Resolve<ITimesheet> {
  constructor(protected service: TimesheetService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheet> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((timesheet: HttpResponse<Timesheet>) => {
          if (timesheet.body) {
            return of(timesheet.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Timesheet());
  }
}
