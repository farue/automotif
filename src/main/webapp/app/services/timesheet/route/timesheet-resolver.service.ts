import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { ITimesheet, Timesheet } from '../../../entities/timesheet/timesheet.model';
import { TimesheetService } from '../timesheet.service';
import { EMPTY, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TimesheetResolverService implements Resolve<ITimesheet> {
  constructor(protected service: TimesheetService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheet> | Observable<never> {
    const id = route.params['timesheetId'];
    if (id) {
      return this.service.getTimesheet(id).pipe(
        catchError(() => {
          this.router.navigate(['404']);
          return EMPTY;
        })
      );
    }
    return of(new Timesheet());
  }
}
