import { Component, Input } from '@angular/core';

@Component({
  selector: 'jhi-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.scss'],
})
export class DataComponent {
  @Input()
  label?: string | null;
  @Input()
  data?: string | null;
}
