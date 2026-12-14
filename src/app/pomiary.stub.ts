import { Observable, of } from 'rxjs';
import { Pomiar } from './pomiar';

export class PomiaryStub {
  private pula: Record<number, Pomiar[]> = {
    1: [
      { data: '2026-12-10', temperatura: 2.5, wilgotnosc: 85, cisnienie: 1012 },
      { data: '2026-12-11', temperatura: 1.0, wilgotnosc: 90, cisnienie: 1010 },
    ],
    2: [
      { data: '2026-12-10', temperatura: 3.2, wilgotnosc: 78, cisnienie: 1015 },
      { data: '2026-12-11', temperatura: 2.1, wilgotnosc: 80, cisnienie: 1014 },
    ],
    3: [
      { data: '2026-12-10', temperatura: 4.0, wilgotnosc: 88, cisnienie: 1008 },
      { data: '2026-12-11', temperatura: 3.5, wilgotnosc: 92, cisnienie: 1006 },
    ],
  };

  pobierzPomiary(id: number): Observable<Pomiar[]> {
    return of(this.pula[id] ?? []);
  }
}