import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BookingService } from '../../services/booking.service';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows reservations made through the shared booking service', () => {
    TestBed.inject(BookingService).book(1);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Réservations : 1');
  });

  it('links to the notifications route', () => {
    fixture.detectChanges();
    const links = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    const notificationsLink = links.find(link => link.textContent?.trim() === 'Notifications');

    expect(notificationsLink?.getAttribute('href')).toBe('/notifications');
  });
});
