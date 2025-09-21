import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChecklistGroup } from '../../models/checklist.model';
import { ProgressCircleComponent } from '../progress-circle/progress-circle.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, ProgressCircleComponent],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  groups = input.required<ChecklistGroup[]>();
  progress = input.required<number>();
  groupSelected = output<string>();

  isOpenOnMobile = input<boolean>(false);
  closeOnMobile = output<void>();

  completedItemsInGroup(group: ChecklistGroup): number {
    return group.items.filter(item => item.status() === 'completed').length;
  }

  groupProgress(group: ChecklistGroup): number {
    if (group.items.length === 0) {
      return 0;
    }
    return (this.completedItemsInGroup(group) / group.items.length) * 100;
  }

  onGroupSelected(id: string) {
    this.groupSelected.emit(id);
  }
}