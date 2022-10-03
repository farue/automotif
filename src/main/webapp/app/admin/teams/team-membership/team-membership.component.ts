import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Team } from '../teams.model';
import { TeamMembershipService } from './team-membership.service';
import { filter } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { TeamMembership } from './team-membership.model';

@Component({
  selector: 'jhi-team-membership',
  templateUrl: './team-membership.component.html',
  styleUrls: ['./team-membership.component.scss'],
})
export class TeamMembershipComponent implements OnInit {
  team: Team | null = null;
  teamMemberships: TeamMembership[] | null = null;

  constructor(private activatedRoute: ActivatedRoute, private teamMembershipService: TeamMembershipService) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ team }) => {
      this.team = team;
    });
    this.activatedRoute.data
      .pipe(
        filter(({ team }) => team != null),
        switchMap(({ team }) => this.teamMembershipService.get((team as Team).id)),
        tap((teamMemberships: TeamMembership[]) => (this.teamMemberships = teamMemberships))
      )
      .subscribe();
  }
}
