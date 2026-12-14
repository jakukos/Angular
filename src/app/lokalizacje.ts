import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Lokalizacja } from './lokalizacja';

@Service()
export class Lokalizacje {
  pobierzLokalizacje(): Observable<Lokalizacja[]>{
    throw new Error("Błąd");
  }
}