import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  readonly bookingService = inject(BookingService);
  links = signal([
    {name: 'Home',path:'/'},
    {name: 'Profil',path:'/profile'},
    {name: 'Conference',path:'/conflist'},
    {name: 'Friends',path:'/friends'},
    {name: 'Notifications',path:'/notifications'}
  ]);
}
