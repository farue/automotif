import { Component, OnInit } from '@angular/core';
import { TeamsService } from './teams.service';
import { finalize } from 'rxjs/operators';
import { Team } from './teams.model';
import { Router } from '@angular/router';

@Component({
  selector: 'jhi-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.scss'],
})
export class TeamsComponent implements OnInit {
  loading = false;
  teams: Team[] = [];

  constructor(private teamsService: TeamsService, private router: Router) {}

  ngOnInit(): void {
    this.teamsService
      .getAll()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(teams => (this.teams = teams));
  }

  navigateToTeam(team: Team): void {
    this.router.navigate([team.id, 'members']);
  }
}
