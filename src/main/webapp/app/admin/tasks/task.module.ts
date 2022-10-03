import { NgModule } from '@angular/core';
import { TaskComponent } from './task.component';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [TaskComponent],
  imports: [SharedModule, UiModule],
})
export class TaskModule {}
