import { NgModule } from '@angular/core';
import { VerificationComponent } from './verification.component';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [VerificationComponent],
  imports: [SharedModule, UiModule],
})
export class VerificationModule {}
