import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-circle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-circle.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressCircleComponent {
  progress = input.required<number>();

  private readonly radius = 28;
  private readonly circumference = 2 * Math.PI * this.radius;

  strokeDashoffset = computed(() => {
    const progressValue = this.progress();
    return this.circumference * (1 - progressValue / 100);
  });

  get getRadius() { return this.radius; }
  get getCircumference() { return this.circumference; }
}
