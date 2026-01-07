import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

type FlightResult = {
  id: string;
  from: string;
  to: string;
  departUtc: string;
  arriveUtc: string;
  priceGBP: number;
};

@Component({
  selector: 'app-flights-search-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <h2>Find flights</h2>

    <form [formGroup]="form" (ngSubmit)="search()" class="card">
      <label>
        From
        <input formControlName="from" placeholder="MAN" />
      </label>

      <label>
        To
        <input formControlName="to" placeholder="CDG" />
      </label>

      <label>
        Date
        <input type="date" formControlName="date" />
      </label>

      <button type="submit" [disabled]="form.invalid">Search</button>
    </form>

    <p *ngIf="results().length === 0">No results yet. Run a search.</p>

    <div *ngFor="let f of results()" class="result">
      <div>
        <strong>{{ f.from }} → {{ f.to }}</strong>
        <div>{{ f.departUtc }} to {{ f.arriveUtc }}</div>
      </div>

      <div>
        <div>£{{ f.priceGBP }}</div>
        <a [routerLink]="['/bookings']" [queryParams]="{ flightId: f.id }">Book</a>
      </div>
    </div>
  `,
  styles: [`
   .hint { color: #6b7280; margin-top: -6px; margin-bottom: 12px; }
    .card { display: grid; gap: 12px; max-width: 420px; padding: 12px; border: 1px solid #333; border-radius: 8px; }
    label { display: grid; gap: 6px; }
    .result { display: flex; justify-content: space-between; padding: 12px; border-bottom: 1px solid #333; }
  `]
})
export class FlightsSearchPage {
  results = signal<FlightResult[]>([]);

  form = new FormGroup({
    from: new FormControl('MAN', { nonNullable: true, validators: [Validators.required, Validators.minLength(3), Validators.maxLength(3)] }),
    to: new FormControl('CDG', { nonNullable: true, validators: [Validators.required, Validators.minLength(3), Validators.maxLength(3)] }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  search() {
    if (this.form.invalid) return;

    const { from, to, date } = this.form.getRawValue();

    // Stubbed data for now. Later we’ll swap this for FlightsApi (GET /api/flights...)
    this.results.set([
      {
        id: crypto.randomUUID(),
        from,
        to,
        departUtc: `${date}T09:30:00Z`,
        arriveUtc: `${date}T11:05:00Z`,
        priceGBP: 129,
      },
      {
        id: crypto.randomUUID(),
        from,
        to,
        departUtc: `${date}T15:10:00Z`,
        arriveUtc: `${date}T16:45:00Z`,
        priceGBP: 159,
      },
    ]);
  }
}
