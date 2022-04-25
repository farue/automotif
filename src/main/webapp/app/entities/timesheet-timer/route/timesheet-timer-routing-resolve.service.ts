import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITimesheetTimer, TimesheetTimer } from '../timesheet-timer.model';
import { TimesheetTimerService } from '../service/timesheet-timer.service';

@Injectable({ providedIn: 'root' })
export class TimesheetTimerRoutingResolveService implements Resolve<ITimesheetTimer> {
  constructor(protected service: TimesheetTimerService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheetTimer> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((timesheetTimer: HttpResponse<TimesheetTimer>) => {
          if (timesheetTimer.body) {
            return of(timesheetTimer.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TimesheetTimer());
  }
}
