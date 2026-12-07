import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceList {
  readonly conferenceService = inject(ConferenceService);
  readonly bookingService = inject(BookingService);

  buttonColor(remaining: number): string {
    return remaining === 0 ? 'red' : remaining < 10 ? 'orange' : 'green';
  }

  register(id: number): void {
    this.bookingService.book(id);
  }
}