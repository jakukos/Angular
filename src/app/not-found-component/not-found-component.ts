import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-not-found-component',
  styleUrl: './not-found-component.css',
  templateUrl: './not-found-component.html',
})
export class NotFoundComponent {
  private router = inject(Router);
  url: string = this.router.url;
}