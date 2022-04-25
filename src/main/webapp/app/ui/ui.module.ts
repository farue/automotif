import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { CheckmarkComponent } from './checkmark/checkmark.component';
import { LoadingOverlayComponent } from './loading-overlay/loading-overlay.component';
import { CountdownComponent } from './countdown/countdown.component';

@NgModule({
  declarations: [CheckmarkComponent, LoadingOverlayComponent, CountdownComponent],
  imports: [SharedModule],
  exports: [CheckmarkComponent, LoadingOverlayComponent, CountdownComponent],
})
export class UiModule {}
