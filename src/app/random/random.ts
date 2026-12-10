import { Component, inject, input } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  private randomService = inject(RandomService);
  max = input.required<number>();
  liczba: number = 0;

  generuj(): void {
    this.liczba = this.randomService.losuj(this.max());
  }
}
