import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type WorkItemStatus = 'Open' | 'Completed';

export interface WorkItemDto {
  id: string;
  title: string;
  status: WorkItemStatus;
  createdAtUtc: string;
}

export interface CreateWorkItemCommand {
  title: string;
}

@Injectable({ providedIn: 'root' })
export class WorkItemsApi {
  private http = inject(HttpClient);
  private baseUrl = '/api/work-items';

  // Query
  list(): Observable<WorkItemDto[]> {
    return this.http.get<WorkItemDto[]>(this.baseUrl);
  }

  // Command
  create(cmd: CreateWorkItemCommand): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(this.baseUrl, cmd);
  }

  // Command
  complete(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/complete`, {});
  }
}
