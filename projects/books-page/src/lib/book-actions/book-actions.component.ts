import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatMenuTrigger, MatMenu, MatMenuItem } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { NgIf } from '@angular/common';

@Component({
  selector: 'bco-book-actions',
  templateUrl: './book-actions.component.html',
  styleUrls: ['./book-actions.component.scss'],
  standalone: true,
  imports: [NgIf, MatIconButton, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem],
})
export class BookActionsComponent {
  @Input() isOnSmallDevice: boolean | null = false;
  @Output() delete = new EventEmitter();
  @Output() select = new EventEmitter();
}
