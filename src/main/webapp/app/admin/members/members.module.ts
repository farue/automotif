import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { MembersComponent } from './members.component';
import { InternetStatusComponent } from './internet-status/internet-status.component';

@NgModule({
  imports: [SharedModule, UiModule],
  declarations: [MembersComponent, InternetStatusComponent],
  exports: [MembersComponent],
})
export class MembersModule {}
