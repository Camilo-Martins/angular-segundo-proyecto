import { Component, Output, EventEmitter } from '@angular/core';
import { Item } from '../../models/item';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-form-item',
  imports: [FormsModule],
  templateUrl: './form-item.html',
})
export class FormItem {
  @Output() addEventEmitter = new EventEmitter();

  private counterId: number = 4;

  addItem() {}

  item: any = {
    name: '',
    price: '',
    quantity: '',
  };

  onSubmit(itemForm: NgForm): void {
    this.addEventEmitter.emit({
      id: this.counterId,
      ...this.item,
    });

    this.counterId++;
    this.item = {
      name: '',
      price: '',
      quantity: '',
    };

    itemForm.reset();
    itemForm.resetForm();
  }
}
