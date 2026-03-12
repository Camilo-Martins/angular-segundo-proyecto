import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-company-view',
  imports: [],
  templateUrl: './company-view.html',
})
export class CompanyView {
  @Input() name!: string;
}
