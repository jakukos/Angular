import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  elementy: string[] = [];

  dodaj(tekst: string): void {
    if (tekst.trim() === '') return;
    this.elementy.push(tekst);
  }

  usun(index: number): void {
    this.elementy.splice(index, 1);
  }
}
