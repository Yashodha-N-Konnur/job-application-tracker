import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChartConfiguration } from 'chart.js';
import { ApplicationService } from '../../services/application.service';
import { STATUSES } from '../../models/application.model';
import { ChartComponent } from '../../shared/chart/chart.component';
import { DaysAgoPipe } from '../../shared/pipes/days-ago.pipe';

const STATUS_COLORS = ['#94a3b8', '#3b82f6', '#a855f7', '#f59e0b', '#22c55e', '#ef4444'];

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, ChartComponent, DaysAgoPipe],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly service = inject(ApplicationService);

  protected readonly statusChart = computed<ChartConfiguration>(() => {
    const counts = this.service.countByStatus();
    return {
      type: 'doughnut',
      data: {
        labels: [...STATUSES],
        datasets: [{ data: STATUSES.map((s) => counts[s]), backgroundColor: STATUS_COLORS }],
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } },
    };
  });

  protected readonly monthChart = computed<ChartConfiguration>(() => {
    const data = this.service.byMonth();
    return {
      type: 'bar',
      data: {
        labels: data.map((d) => d.month),
        datasets: [{ label: 'Applications', data: data.map((d) => d.count), backgroundColor: '#3b82f6', borderRadius: 6 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
        plugins: { legend: { display: false } },
      },
    };
  });
}
