import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Pomiar } from './pomiar';

@Service()
export class Pomiary {
  pobierzPomiary(id: number): Observable<Pomiar[]>{
    throw new Error("Błąd");
  }
}