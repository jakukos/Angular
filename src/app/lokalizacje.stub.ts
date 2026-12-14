import { Observable, of } from 'rxjs';
import { Lokalizacja } from './lokalizacja';

export class LokalizacjeStub {
  pobierzLokalizacje(): Observable<Lokalizacja[]> {
    return of([
      { id: 1, nazwa: 'Szczecin' },
      { id: 2, nazwa: 'Police' },
      { id: 3, nazwa: 'Stargard' },
    ]);
  }
}