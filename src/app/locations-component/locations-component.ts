import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lokalizacje } from '../lokalizacje';
import { Lokalizacja } from '../lokalizacja';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatCardModule, MatListModule, MatIconModule],
  selector: 'app-locations-component',
  styleUrl: './locations-component.css',
  templateUrl: './locations-component.html',
})
export class LocationsComponent implements OnInit {
  private lokalizacjeService = inject(Lokalizacje);
  lokalizacje: Lokalizacja[] = [];
  wariant = 2

  ngOnInit(): void {
    this.lokalizacjeService.pobierzLokalizacje().subscribe(dane => {
      this.lokalizacje = dane;
    });
  }
}