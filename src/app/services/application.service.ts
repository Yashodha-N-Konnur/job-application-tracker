import { Injectable, computed, effect, signal } from '@angular/core';
import { JobApplication, NewApplication, STATUSES, Status } from '../models/application.model';

const STORAGE_KEY = 'job-tracker-applications';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  // Single source of truth. Everything else is derived from it.
  private readonly _apps = signal<JobApplication[]>(this.load());
  readonly applications = this._apps.asReadonly();

  readonly total = computed(() => this._apps().length);

  readonly countByStatus = computed(() => {
    const counts = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
    for (const app of this._apps()) counts[app.status]++;
    return counts;
  });

  /** Applications still in progress (not yet an Offer or Rejection, not a Wishlist item). */
  readonly activeCount = computed(() => {
    const c = this.countByStatus();
    return c['Applied'] + c['Online Test'] + c['Interview'];
  });

  /** % of submitted applications that moved beyond "Applied". */
  readonly responseRate = computed(() => {
    const c = this.countByStatus();
    const submitted = this.total() - c['Wishlist'];
    if (submitted === 0) return 0;
    const responded = c['Online Test'] + c['Interview'] + c['Offer'];
    return Math.round((responded / submitted) * 100);
  });

  /** Last 6 months that have applications -> [{ month: '2026-12', count: 4 }] */
  readonly byMonth = computed(() => {
    const map = new Map<string, number>();
    for (const app of this._apps()) {
      if (!app.dateApplied) continue;
      const month = app.dateApplied.slice(0, 7);
      map.set(month, (map.get(month) ?? 0) + 1);
    }
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, count]) => ({ month, count }));
  });

  /** Follow-ups due today or earlier for applications that are still open. */
  readonly dueFollowUps = computed(() => {
    const today = new Date().toISOString().slice(0, 10);
    return this._apps()
      .filter((a) => a.followUpDate && a.followUpDate <= today && !['Offer', 'Rejected'].includes(a.status))
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
  });

  constructor() {
    // Runs whenever the signal changes -> keeps localStorage in sync automatically.
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._apps()));
      } catch {
        /* storage full or blocked - ignore */
      }
    });
  }

  getById(id: string): JobApplication | undefined {
    return this._apps().find((a) => a.id === id);
  }

  add(data: NewApplication): void {
    const app: JobApplication = { ...data, id: crypto.randomUUID() };
    this._apps.update((list) => [app, ...list]);
  }

  update(id: string, changes: Partial<NewApplication>): void {
    this._apps.update((list) => list.map((a) => (a.id === id ? { ...a, ...changes } : a)));
  }

  updateStatus(id: string, status: Status): void {
    this.update(id, { status });
  }

  remove(id: string): void {
    this._apps.update((list) => list.filter((a) => a.id !== id));
  }

  seedSample(): void {
    const day = (offset: number) => {
      const d = new Date();
      d.setDate(d.getDate() + offset);
      return d.toISOString().slice(0, 10);
    };
    const base = { jobLink: '', contactName: '', contactEmail: '', notes: '', salary: '' };
    const sample: NewApplication[] = [
      { ...base, company: 'Infosys', role: 'Frontend Developer', status: 'Interview', dateApplied: day(-20), location: 'Bengaluru', source: 'Company Site', followUpDate: day(-1), salary: '6 LPA' },
      { ...base, company: 'Zoho', role: 'Angular Developer', status: 'Online Test', dateApplied: day(-12), location: 'Chennai', source: 'LinkedIn', followUpDate: day(2) },
      { ...base, company: 'Freshworks', role: 'UI Engineer', status: 'Applied', dateApplied: day(-8), location: 'Remote', source: 'Naukri', followUpDate: day(-2) },
      { ...base, company: 'Swiggy', role: 'SDE 1 (Web)', status: 'Rejected', dateApplied: day(-35), location: 'Bengaluru', source: 'Referral', followUpDate: '' },
      { ...base, company: 'Razorpay', role: 'Frontend Engineer', status: 'Wishlist', dateApplied: day(0), location: 'Bengaluru', source: 'LinkedIn', followUpDate: '' },
      { ...base, company: 'Thoughtworks', role: 'Associate Developer', status: 'Offer', dateApplied: day(-45), location: 'Pune', source: 'Referral', followUpDate: '', salary: '9 LPA' },
    ];
    sample.forEach((s) => this.add(s));
  }

  private load(): JobApplication[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as JobApplication[]) : [];
    } catch {
      return [];
    }
  }
}
