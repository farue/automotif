import { NgModule } from '@angular/core';
import { CompensationComponent } from './compensation.component';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [CompensationComponent],
  imports: [SharedModule, UiModule],
})
export class CompensationModule {}
