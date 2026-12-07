import { computed, inject, Injectable, signal } from '@angular/core';
import { ConferenceService } from './conference.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly _bookingIds = signal<number[]>([]);

  readonly bookingIds = this._bookingIds.asReadonly();
  readonly bookingCount = computed(() => this._bookingIds().length);

  isBooked(conferenceId: number): boolean {
    return this._bookingIds().includes(conferenceId);
  }

  book(conferenceId: number): boolean {
    if (this.isBooked(conferenceId) || !this.conferenceService.reserveSeat(conferenceId)) {
      return false;
    }

    this._bookingIds.update(ids => [...ids, conferenceId]);
    return true;
  }
}
