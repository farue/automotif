import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITimesheetTime, TimesheetTime } from '../timesheet-time.model';
import { TimesheetTimeService } from '../service/timesheet-time.service';

@Injectable({ providedIn: 'root' })
export class TimesheetTimeRoutingResolveService implements Resolve<ITimesheetTime> {
  constructor(protected service: TimesheetTimeService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheetTime> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((timesheetTime: HttpResponse<TimesheetTime>) => {
          if (timesheetTime.body) {
            return of(timesheetTime.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TimesheetTime());
  }
}
