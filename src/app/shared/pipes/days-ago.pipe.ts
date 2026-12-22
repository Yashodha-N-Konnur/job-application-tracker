import { Pipe, PipeTransform } from '@angular/core';

/** '2026-12-10' -> '11 days ago' */
@Pipe({ name: 'daysAgo' })
export class DaysAgoPipe implements PipeTransform {
  transform(date: string): string {
    if (!date) return '-';
    const diff = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000);
    if (diff <= 0) return 'today';
    if (diff === 1) return '1 day ago';
    return `${diff} days ago`;
  }
}
