import { NgModule } from '@angular/core';
import { AdministrationComponent } from './administration.component';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [AdministrationComponent],
  imports: [SharedModule, UiModule],
  exports: [AdministrationComponent],
})
export class AdministrationModule {}
