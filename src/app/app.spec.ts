import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ApplicationService } from './services/application.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});

describe('ApplicationService', () => {
  let service: ApplicationService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApplicationService);
  });

  const sample = {
    company: 'Acme', role: 'Dev', status: 'Applied' as const, dateApplied: '2026-12-01', location: '',
    jobLink: '', source: 'Other', salary: '', followUpDate: '', contactName: '', contactEmail: '', notes: '',
  };

  it('adds, updates status and removes an application', () => {
    service.add(sample);
    expect(service.total()).toBe(1);

    const id = service.applications()[0].id;
    service.updateStatus(id, 'Interview');
    expect(service.countByStatus()['Interview']).toBe(1);

    service.remove(id);
    expect(service.total()).toBe(0);
  });
});
