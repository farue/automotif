import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITimesheetTask, TimesheetTask } from '../timesheet-task.model';
import { TimesheetTaskService } from '../service/timesheet-task.service';

@Injectable({ providedIn: 'root' })
export class TimesheetTaskRoutingResolveService implements Resolve<ITimesheetTask> {
  constructor(protected service: TimesheetTaskService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheetTask> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((timesheetTask: HttpResponse<TimesheetTask>) => {
          if (timesheetTask.body) {
            return of(timesheetTask.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TimesheetTask());
  }
}
