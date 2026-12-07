import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingService } from '../../services/booking.service';

import { ConferenceList } from './conference-list';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('reserves a place and updates the shared booking state', () => {
    const bookingService = TestBed.inject(BookingService);

    component.register(1);
    fixture.detectChanges();

    expect(bookingService.bookingCount()).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Inscrit');
  });

  it('filters conferences by subject through the shared conference service', () => {
    component.conferenceService.setSelectedSubject('Développement web');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('WEB CONFERENCE');
    expect(fixture.nativeElement.textContent).not.toContain('ANGULAR 21 CONFERENCE');
  });
});
