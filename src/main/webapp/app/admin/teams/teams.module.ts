import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { TeamsComponent } from './teams.component';
import { TeamMembershipComponent } from './team-membership/team-membership.component';

@NgModule({
  imports: [SharedModule, UiModule],
  declarations: [TeamsComponent, TeamMembershipComponent],
  exports: [TeamsComponent],
})
export class TeamsModule {}
