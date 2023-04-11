import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { UiModule } from '../../ui/ui.module';
import { TransactionComponent } from './transaction.component';
import { TransactionBookComponent } from './transaction-book.component';

@NgModule({
  declarations: [TransactionComponent, TransactionBookComponent],
  imports: [SharedModule, UiModule],
})
export class TransactionModule {}
