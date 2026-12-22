import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { SOURCES, STATUSES, Status } from '../../models/application.model';

@Component({
  selector: 'app-application-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './application-form.html',
})
export class ApplicationForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ApplicationService);

  protected readonly statuses = STATUSES;
  protected readonly sources = SOURCES;

  private readonly id = this.route.snapshot.paramMap.get('id'); // null when adding
  protected readonly isEdit = this.id !== null;

  protected readonly form = this.fb.group({
    company: ['', Validators.required],
    role: ['', Validators.required],
    status: ['Applied' as Status],
    dateApplied: [new Date().toISOString().slice(0, 10), Validators.required],
    location: [''],
    jobLink: ['', Validators.pattern(/^(https?:\/\/.+)?$/)],
    source: ['LinkedIn'],
    salary: [''],
    followUpDate: [''],
    contactName: [''],
    contactEmail: ['', Validators.email],
    notes: [''],
  });

  constructor() {
    if (this.id) {
      const existing = this.service.getById(this.id);
      if (existing) {
        const { id: _ignore, ...values } = existing;
        this.form.patchValue(values);
      } else {
        this.router.navigate(['/applications']);
      }
    }
  }

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    if (this.id) {
      this.service.update(this.id, value);
    } else {
      this.service.add(value);
    }
    this.router.navigate(['/applications']);
  }
}
