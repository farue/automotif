import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITimesheetProject, TimesheetProject } from '../timesheet-project.model';
import { TimesheetProjectService } from '../service/timesheet-project.service';

@Injectable({ providedIn: 'root' })
export class TimesheetProjectRoutingResolveService implements Resolve<ITimesheetProject> {
  constructor(protected service: TimesheetProjectService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITimesheetProject> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((timesheetProject: HttpResponse<TimesheetProject>) => {
          if (timesheetProject.body) {
            return of(timesheetProject.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TimesheetProject());
  }
}
