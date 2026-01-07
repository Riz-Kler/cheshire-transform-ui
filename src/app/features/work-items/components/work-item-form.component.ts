import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { WorkItemsApi } from '../data/work-items.api';

@Component({
  selector: 'app-work-item-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Title
        <input formControlName="title" />
      </label>

      <button type="submit" [disabled]="form.invalid || submitting">
        Create
      </button>
    </form>
  `,
})
export class WorkItemFormComponent {
  private api = inject(WorkItemsApi);

  submitting = false;

  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
  });

  submit() {
    if (this.form.invalid || this.submitting) return;

    this.submitting = true;
    this.api.create({ title: this.form.value.title! }).subscribe({
      next: () => {
        this.form.reset({ title: '' });
        this.submitting = false;
      },
      error: () => (this.submitting = false),
    });
  }
}
