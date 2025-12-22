import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent,
} from '@angular/material/card';

@Component({
  selector: 'bco-books-total',
  templateUrl: './books-total.component.html',
  styleUrls: ['./books-total.component.scss'],
  standalone: true,
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent, CurrencyPipe],
})
export class BooksTotalComponent {
  @Input() total: number | null = 0;
}
