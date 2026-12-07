import { computed, Injectable, signal } from '@angular/core';

export interface Conference {
  id: number;
  title: string;
  description: string;
  date: Date;
  place: string;
  subject: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21.',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      subject: 'Angular',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      subject: 'Angular',
      maxParticipants: 50,
      nbParticipants: 44,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les tendances du développement web.',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      subject: 'Développement web',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ]);

  readonly conferences = this._conferences.asReadonly();
  readonly searchTerm = signal('');
  readonly selectedSubject = signal('');
  readonly subjects = computed(() =>
    [...new Set(this._conferences().map(conference => conference.subject))].sort()
  );
  readonly filteredConferences = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const subject = this.selectedSubject();

    return this._conferences().filter(conference =>
      conference.title.toLowerCase().includes(term) &&
      (!subject || conference.subject === subject)
    );
  });

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  setSelectedSubject(subject: string): void {
    this.selectedSubject.set(subject);
  }

  reserveSeat(conferenceId: number): boolean {
    let reserved = false;

    this._conferences.update(conferences =>
      conferences.map(conference => {
        if (conference.id !== conferenceId || conference.nbParticipants >= conference.maxParticipants) {
          return conference;
        }

        reserved = true;
        return { ...conference, nbParticipants: conference.nbParticipants + 1 };
      })
    );

    return reserved;
  }
}
