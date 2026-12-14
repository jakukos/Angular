import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Pomiary } from '../pomiary';
import { Pomiar } from '../pomiar';

@Component({
  imports: [],
  selector: 'app-details-component',
  styleUrl: './details-component.css',
  templateUrl: './details-component.html',
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private pomiaryService = inject(Pomiary);
  id: number = 0;
  pomiary: Pomiar[] = [];

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
      this.pomiaryService.pobierzPomiary(this.id).subscribe(dane => {
        this.pomiary = dane;
      });
    });
  }
}