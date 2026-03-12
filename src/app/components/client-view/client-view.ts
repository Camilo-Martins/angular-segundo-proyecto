import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-client-view',
  imports: [],
  templateUrl: './client-view.html',
})
export class ClientView {
  @Input() name!: string;
  @Input() lastname!: string;
  @Input() country!: string;
  @Input() city!: string;
}
