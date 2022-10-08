import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { UiModule } from '../../ui/ui.module';
import { TimesheetComponent } from './timesheet.component';
import { TimesheetTimesComponent } from './timesheet-times/timesheet-times.component';
import { TimesheetTimesUpdateComponent } from './timesheet-times/update/timesheet-times-update.component';
import { RouterModule } from '@angular/router';
import { EngageComponent } from './timesheet-times/engage/engage.component';
import { TimerComponent } from './timer/timer.component';

@NgModule({
  imports: [SharedModule, NgSelectModule, FormsModule, UiModule, RouterModule],
  declarations: [TimesheetComponent, TimesheetTimesComponent, TimesheetTimesUpdateComponent, EngageComponent, TimerComponent],
  exports: [TimesheetComponent],
})
export class TimesheetModule {}
