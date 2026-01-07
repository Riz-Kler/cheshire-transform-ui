import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-bookings-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <h2>Book flight</h2>

    <p *ngIf="flightId()">Booking for flight: <strong>{{ flightId() }}</strong></p>

    <form [formGroup]="form" (ngSubmit)="submit()" class="card">
      <label>
        Passenger name
        <input formControlName="passengerName" />
      </label>

      <label>
        Email
        <input formControlName="email" type="email" />
      </label>

      <button type="submit" [disabled]="form.invalid || submitting()">Confirm booking</button>
    </form>

    <p *ngIf="confirmationId()">Confirmed. Booking reference: <strong>{{ confirmationId() }}</strong></p>

    <p><a routerLink="/flights">Back to search</a></p>
  `,
  styles: [`
    .card { display: grid; gap: 12px; max-width: 420px; padding: 12px; border: 1px solid #333; border-radius: 8px; }
    label { display: grid; gap: 6px; }
  `]
})
export class BookingsPage {
  submitting = signal(false);
  confirmationId = signal<string | null>(null);

  flightId = signal<string | null>(null);

  form = new FormGroup({
    passengerName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
  });

  constructor(route: ActivatedRoute) {
    const id = route.snapshot.queryParamMap.get('flightId');
    this.flightId.set(id);
  }

  submit() {
    if (this.form.invalid) return;

    this.submitting.set(true);

    // Stubbed booking confirmation for now.
    // Later we’ll call POST /api/bookings (command)
    setTimeout(() => {
      this.confirmationId.set(`CT-${Math.floor(Math.random() * 1_000_000)}`);
      this.submitting.set(false);
    }, 400);
  }
}
