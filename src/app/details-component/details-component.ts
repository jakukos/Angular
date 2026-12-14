import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute , RouterLink} from '@angular/router';
import { Pomiary } from '../pomiary';
import { Pomiar } from '../pomiar';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatCardModule, MatTableModule, MatButtonModule, MatIconModule],
  selector: 'app-details-component',
  styleUrl: './details-component.css',
  templateUrl: './details-component.html',
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private pomiaryService = inject(Pomiary);
  id: number = 0;
  pomiary: Pomiar[] = [];
  wariant = 2;
  kolumny: string[] = ['data', 'temperatura', 'wilgotnosc', 'cisnienie'];

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
      this.pomiaryService.pobierzPomiary(this.id).subscribe(dane => {
        this.pomiary = dane;
      });
    });
  }
}