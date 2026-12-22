import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { JobApplication, STATUSES, Status } from '../../models/application.model';
import { StatusClassPipe } from '../../shared/pipes/status-class.pipe';
import { DaysAgoPipe } from '../../shared/pipes/days-ago.pipe';

type SortBy = 'newest' | 'oldest' | 'company';

@Component({
  selector: 'app-application-list',
  imports: [FormsModule, RouterLink, StatusClassPipe, DaysAgoPipe],
  templateUrl: './application-list.html',
})
export class ApplicationList {
  protected readonly service = inject(ApplicationService);
  protected readonly statuses = STATUSES;

  // Filter state lives in signals; `filtered` recomputes automatically when any of them change.
  protected readonly search = signal('');
  protected readonly statusFilter = signal<'All' | Status>('All');
  protected readonly sortBy = signal<SortBy>('newest');

  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const status = this.statusFilter();
    const sort = this.sortBy();

    const list = this.service.applications().filter((a) => {
      const matchesText = !term || `${a.company} ${a.role} ${a.location}`.toLowerCase().includes(term);
      const matchesStatus = status === 'All' || a.status === status;
      return matchesText && matchesStatus;
    });

    return [...list].sort((a, b) => {
      if (sort === 'company') return a.company.localeCompare(b.company);
      const diff = a.dateApplied.localeCompare(b.dateApplied);
      return sort === 'newest' ? -diff : diff;
    });
  });

  protected setStatus(id: string, value: string): void {
    this.service.updateStatus(id, value as Status);
  }

  protected remove(app: JobApplication): void {
    if (confirm(`Delete the application to ${app.company}?`)) {
      this.service.remove(app.id);
    }
  }

  protected exportCsv(): void {
    const headers = ['Company', 'Role', 'Status', 'Date Applied', 'Location', 'Source', 'Salary', 'Follow-up', 'Contact', 'Email', 'Link', 'Notes'];
    const esc = (v: string) => `"${(v ?? '').replace(/"/g, '""')}"`;
    const rows = this.filtered().map((a) =>
      [a.company, a.role, a.status, a.dateApplied, a.location, a.source, a.salary, a.followUpDate, a.contactName, a.contactEmail, a.jobLink, a.notes].map(esc).join(','),
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'job-applications.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
}
