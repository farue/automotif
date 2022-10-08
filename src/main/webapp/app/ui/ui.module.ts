import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { CheckmarkComponent } from './checkmark/checkmark.component';
import { LoadingOverlayComponent } from './loading-overlay/loading-overlay.component';
import { CountdownComponent } from './countdown/countdown.component';
import { DataComponent } from './data/data.component';

@NgModule({
  declarations: [CheckmarkComponent, LoadingOverlayComponent, CountdownComponent, DataComponent],
  imports: [SharedModule],
  exports: [CheckmarkComponent, LoadingOverlayComponent, CountdownComponent, DataComponent],
})
export class UiModule {}
