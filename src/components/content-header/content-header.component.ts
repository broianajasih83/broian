import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentHeaderComponent {
  totalCount = input.required<number>();
  completedCount = input.required<number>();
  geminiApiKeyMissing = input.required<boolean>();

  generateSummary = output<void>();
  resetAll = output<void>();
  menuClicked = output<void>();

  onGenerateSummary() {
    this.generateSummary.emit();
  }

  onResetAll() {
    this.resetAll.emit();
  }
}
