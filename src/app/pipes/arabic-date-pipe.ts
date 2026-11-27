import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'arabicDate' })
export class ArabicDatePipe implements PipeTransform {
  transform(value: string, withYear: boolean = true): string {
    const options: Intl.DateTimeFormatOptions = withYear
      ? { year: 'numeric', month: 'long', day: 'numeric' }
      : { month: 'long', day: 'numeric' };
    return new Date(value).toLocaleDateString('ar-EG', options);
  }
}
