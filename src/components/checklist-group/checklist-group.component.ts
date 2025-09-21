import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChecklistGroup, ChecklistItem } from '../../models/checklist.model';
import { ChecklistItemComponent } from '../checklist-item/checklist-item.component';

@Component({
  selector: 'app-checklist-group',
  standalone: true,
  imports: [CommonModule, ChecklistItemComponent],
  template: `
    <section [id]="group().sanitizedId" class="mb-12 scroll-mt-20">
      <h2 class="text-2xl font-bold text-gray-800 mb-2">{{ group().title }}</h2>
      <p class="text-gray-600 mb-6">{{ group().description }}</p>
      <div class="space-y-4">
        @for (item of group().items; track item.id; let isFirst = $first; let isLast = $last) {
          <app-checklist-item 
            [item]="item" 
            [isExpanded]="expandedItemId() === item.id"
            [isFirstItem]="isFirst"
            [isLastItem]="isLast"
            (itemClicked)="toggleItem(item.id)"
            (requestStatusChange)="onStatusChangeRequested($event)"
            (previousClicked)="navigateToItem(item.id, 'previous')"
            (nextClicked)="navigateToItem(item.id, 'next')"
          />
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChecklistGroupComponent {
  group = input.required<ChecklistGroup>();
  itemResetRequested = output<ChecklistItem>();

  expandedItemId = signal<string | null>(null);

  onStatusChangeRequested(item: ChecklistItem) {
    this.itemResetRequested.emit(item);
  }

  toggleItem(itemId: string) {
    this.expandedItemId.update(currentId => (currentId === itemId ? null : itemId));
  }

  navigateToItem(currentItemId: string, direction: 'previous' | 'next') {
    const items = this.group().items;
    const currentIndex = items.findIndex(item => item.id === currentItemId);

    if (currentIndex === -1) {
      return;
    }

    const newIndex = direction === 'previous' ? currentIndex - 1 : currentIndex + 1;

    if (newIndex >= 0 && newIndex < items.length) {
      this.expandedItemId.set(items[newIndex].id);
    }
  }
}