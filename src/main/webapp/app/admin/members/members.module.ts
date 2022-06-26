import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { MembersComponent } from './members.component';
import { InternetModule } from '../../services/internet/internet.module';

@NgModule({
  imports: [SharedModule, UiModule, InternetModule],
  declarations: [MembersComponent],
  exports: [MembersComponent],
})
export class MembersModule {}
