import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProjectComponent } from './project.component';
import { ProjectModule } from './project.module';

@NgModule({
  imports: [
    ProjectModule,
    RouterModule.forChild([
      {
        path: '',
        component: ProjectComponent,
        data: {
          pageTitle: 'admin.project.title',
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class ProjectRoutingModule {}
