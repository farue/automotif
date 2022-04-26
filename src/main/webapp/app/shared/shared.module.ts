import { NgModule } from '@angular/core';

import { SharedLibsModule } from './shared-libs.module';
import { FindLanguageFromKeyPipe } from './language/find-language-from-key.pipe';
import { TranslateDirective } from './language/translate.directive';
import { AlertComponent } from './alert/alert.component';
import { AlertErrorComponent } from './alert/alert-error.component';
import { HasAnyAuthorityDirective } from './auth/has-any-authority.directive';
import { DurationPipe } from './date/duration.pipe';
import { FormatMediumDatetimePipe } from './date/format-medium-datetime.pipe';
import { FormatMediumDatePipe } from './date/format-medium-date.pipe';
import { SortByDirective } from './sort/sort-by.directive';
import { SortDirective } from './sort/sort.directive';
import { ItemCountComponent } from './pagination/item-count.component';
import { MaterialModule } from './material.module';
import { I18nPipe } from './pipes/i18n.pipe';
import { I18nDatePipe } from './pipes/i18n-date.pipe';
import { I18nCurrencyPipe } from './pipes/i18n-currency.pipe';
import { I18nDurationPipe } from './pipes/i18n-duration.pipe';
import { ContainerComponent } from './container/container.component';

@NgModule({
  imports: [SharedLibsModule, MaterialModule],
  declarations: [
    FindLanguageFromKeyPipe,
    TranslateDirective,
    AlertComponent,
    AlertErrorComponent,
    HasAnyAuthorityDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
    SortByDirective,
    SortDirective,
    ItemCountComponent,
    // Automotif
    I18nPipe,
    I18nDatePipe,
    I18nCurrencyPipe,
    I18nDurationPipe,
    ContainerComponent,
  ],
  exports: [
    SharedLibsModule,
    FindLanguageFromKeyPipe,
    TranslateDirective,
    AlertComponent,
    AlertErrorComponent,
    HasAnyAuthorityDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
    SortByDirective,
    SortDirective,
    ItemCountComponent,
    // Automotif
    MaterialModule,
    I18nPipe,
    I18nDatePipe,
    I18nCurrencyPipe,
    I18nDurationPipe,
    ContainerComponent,
  ],
})
export class SharedModule {}
