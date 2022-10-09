import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { ITimesheetTime } from '../timesheet.model';
import { TimesheetService } from '../timesheet.service';
import { EMPTY, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TimeResolverService implements Resolve<ITimesheetTime> {
  constructor(protected service: TimesheetService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheetTime> | Observable<never> {
    const id = route.params['timeId'];
    if (id) {
      return this.service.getTimesheetTime(id).pipe(
        catchError(() => {
          this.router.navigate(['404']);
          return EMPTY;
        })
      );
    }
    return EMPTY;
  }
}
