import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'i18nDuration',
})
export class I18nDurationPipe implements PipeTransform {
  transform(value: plugin.Duration | string | number | null | undefined): string | null {
    if (value == null || value === '' || value !== value) {
      return null;
    }
    if (typeof value === 'string') {
      return value;
    }
    if (typeof value !== 'number') {
      value = value.as('ms');
    }

    return I18nDurationPipe.formatMs(value);
  }

  private static formatMs(ms: number): string {
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor(ms / (1000 * 60 * 60));
    return `${hours < 10 ? '0' + String(hours) : String(hours)}:${minutes < 10 ? '0' + String(minutes) : String(minutes)}`;
  }
}
