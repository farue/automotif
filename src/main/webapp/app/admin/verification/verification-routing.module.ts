import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { VerificationComponent } from './verification.component';
import { VerificationModule } from './verification.module';

@NgModule({
  imports: [
    VerificationModule,
    RouterModule.forChild([
      {
        path: '',
        component: VerificationComponent,
        data: {
          pageTitle: 'admin.verification.title',
        },
      },
    ]),
  ],
  exports: [RouterModule],
})
export class VerificationRoutingModule {}
