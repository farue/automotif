import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TaskComponent } from './task.component';
import { TaskModule } from './task.module';

@NgModule({
  imports: [
    TaskModule,
    RouterModule.forChild([
      {
        path: '',
        component: TaskComponent,
        data: {
          pageTitle: 'admin.teams.title',
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class TaskRoutingModule {}
