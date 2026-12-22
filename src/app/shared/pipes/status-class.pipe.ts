import { Pipe, PipeTransform } from '@angular/core';

/** 'Online Test' -> 'status-online-test' (used for badge colours in CSS) */
@Pipe({ name: 'statusClass' })
export class StatusClassPipe implements PipeTransform {
  transform(status: string): string {
    return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
  }
}
