import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CompensationComponent } from './compensation.component';
import { CompensationModule } from './compensation.module';

@NgModule({
  imports: [
    CompensationModule,
    RouterModule.forChild([
      {
        path: '',
        component: CompensationComponent,
        data: {
          pageTitle: 'admin.compensation.title',
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class CompensationRoutingModule {}
