import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { MembersComponent } from './members.component';

@NgModule({
  imports: [SharedModule, UiModule],
  declarations: [MembersComponent],
  exports: [MembersComponent],
})
export class MembersModule {}
