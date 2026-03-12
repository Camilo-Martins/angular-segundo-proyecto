import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../../models/item';
import { RowItem } from '../row-item/row-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-items',
  imports: [CommonModule, RowItem],
  templateUrl: './list-items.html',
})
export class ListItems {
  @Input() items: Item[] = [];

  @Output() removeEmiter: EventEmitter<number> = new EventEmitter();

  onRemove(id: number) {
    this.removeEmiter.emit(id);
  }
}
