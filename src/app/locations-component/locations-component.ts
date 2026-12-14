import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lokalizacje } from '../lokalizacje';
import { Lokalizacja } from '../lokalizacja';

@Component({
  imports: [RouterLink],
  selector: 'app-locations-component',
  styleUrl: './locations-component.css',
  templateUrl: './locations-component.html',
})
export class LocationsComponent implements OnInit {
  private lokalizacjeService = inject(Lokalizacje);
  lokalizacje: Lokalizacja[] = [];

  ngOnInit(): void {
    this.lokalizacjeService.pobierzLokalizacje().subscribe(dane => {
      this.lokalizacje = dane;
    });
  }
}