import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { EMPTY, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Team } from './teams.model';
import { TeamsService } from './teams.service';

@Injectable({ providedIn: 'root' })
export class TeamResolveService implements Resolve<Team> {
  constructor(private service: TeamsService, private router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<Team> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.get(id).pipe(
        catchError(() => {
          this.router.navigate(['404']);
          return EMPTY;
        })
      );
    }
    this.router.navigate(['404']);
    return EMPTY;
  }
}
