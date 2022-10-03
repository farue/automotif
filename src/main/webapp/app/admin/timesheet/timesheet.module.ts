import { NgModule } from '@angular/core';
import { TimesheetComponent } from './timesheet.component';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [TimesheetComponent],
  imports: [SharedModule, UiModule],
})
export class TimesheetModule {}
