import { Injectable, inject, signal } from '@angular/core';
import { WorkItemsApi, WorkItemDto } from './work-items.api';
import { finalize } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WorkItemsStore {
  private api = inject(WorkItemsApi);

  items = signal<WorkItemDto[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  load() {
    this.loading.set(true);
    this.error.set(null);

    this.api.list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (items) => this.items.set(items),
        error: (err) => this.error.set(err?.message ?? 'Failed to load work items'),
      });
  }
}
