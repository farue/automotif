import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { TeamsComponent } from './teams.component';

@NgModule({
  imports: [SharedModule, UiModule],
  declarations: [TeamsComponent],
  exports: [TeamsComponent],
})
export class TeamsModule {}
