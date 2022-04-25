import { Component, Input } from '@angular/core';

@Component({
  selector: 'jhi-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
})
export class ContainerComponent {
  @Input()
  width: 'full' | 'large' | 'medium' | 'small' = 'large';
}
