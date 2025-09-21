import { Component, ChangeDetectionStrategy, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

// Components
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ContentHeaderComponent } from './components/content-header/content-header.component';
import { ChecklistGroupComponent } from './components/checklist-group/checklist-group.component';
import { SummaryModalComponent } from './components/summary-modal/summary-modal.component';
import { ConfirmationModalComponent } from './components/confirmation-modal/confirmation-modal.component';
import { ToastComponent } from './components/toast/toast.component';

// Models
import { ChecklistGroup, ChecklistItem } from './models/checklist.model';

// Services
import { MrmikDataService } from './services/mrmik-data.service';
import { PersistenceService, SavedItemState } from './services/persistence.service';
import { GeminiService } from './services/gemini.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    ContentHeaderComponent,
    ChecklistGroupComponent,
    SummaryModalComponent,
    ConfirmationModalComponent,
    ToastComponent,
  ],
  templateUrl: './app.component.html',
  styles: [
    `
    :host {
      display: block;
      height: 100%;
    }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private mrmikDataService = inject(MrmikDataService);
  private persistenceService = inject(PersistenceService);
  private geminiService = inject(GeminiService);

  checklistGroups = signal<ChecklistGroup[]>([]);
  isSidebarOpen = signal(false);
  
  // Modal states
  showSummaryModal = signal(false);
  summaryContent = signal('');
  isSummaryLoading = signal(false);
  
  showConfirmationModal = signal(false);
  itemToReset = signal<ChecklistItem | null>(null);
  
  // Toast state
  showToast = signal(false);
  toastMessage = signal('');

  geminiApiKeyMissing = this.geminiService.apiKeyIsMissing;

  constructor() {
    this.loadInitialData();

    // Auto-save effect
    effect(() => {
      const stateToSave: { [key: string]: SavedItemState } = {};
      this.checklistGroups().forEach(group => {
        group.items.forEach(item => {
          // This will trigger the effect when any of these signals change
          const status = item.status();
          const userEvidence = item.userEvidence();
          const userFile = item.userFile();

          stateToSave[item.id] = {
            status,
            userEvidence,
            userFile
          };
        });
      });
      
      // Only save if the data is loaded
      if (Object.keys(stateToSave).length > 0) {
        this.persistenceService.saveState(stateToSave);
      }
    });
  }
  
  private loadInitialData() {
    const data = this.mrmikDataService.getChecklistData();
    const savedState = this.persistenceService.loadState();
    
    data.forEach(group => {
      group.items.forEach(item => {
        if (savedState[item.id]) {
          const savedItem = savedState[item.id];
          item.status.set(savedItem.status);
          item.userEvidence.set(savedItem.userEvidence);
          item.userFile.set(savedItem.userFile);
        }
      });
    });
    
    this.checklistGroups.set(data);
  }

  allItems = computed(() => this.checklistGroups().flatMap(group => group.items));
  
  completedItems = computed(() => this.allItems().filter(item => item.status() === 'completed'));
  
  incompleteItems = computed(() => this.allItems().filter(item => item.status() === 'not-completed'));

  totalItemsCount = computed(() => this.allItems().length);
  completedItemsCount = computed(() => this.completedItems().length);

  progress = computed(() => {
    const total = this.totalItemsCount();
    if (total === 0) return 0;
    return (this.completedItemsCount() / total) * 100;
  });
  
  handleRequestStatusChange(item: ChecklistItem) {
    this.itemToReset.set(item);
    this.showConfirmationModal.set(true);
  }

  confirmStatusReset() {
    const item = this.itemToReset();
    if (item) {
      item.status.set('not-completed');
      item.userEvidence.set('');
      item.userFile.set(null);
    }
    this.closeConfirmationModal();
  }

  closeConfirmationModal() {
    this.showConfirmationModal.set(false);
    this.itemToReset.set(null);
  }

  async generateSummary() {
    this.isSummaryLoading.set(true);
    this.showSummaryModal.set(true);
    const summary = await this.geminiService.generateSummary(this.incompleteItems(), this.completedItems());
    this.summaryContent.set(summary);
    this.isSummaryLoading.set(false);
  }
  
  resetAllProgress() {
    this.checklistGroups().forEach(group => {
      group.items.forEach(item => {
        item.status.set('not-completed');
        item.userEvidence.set('');
        item.userFile.set(null);
      });
    });
    this.persistenceService.saveState({}); // Clear saved state
    this.displayToast('Seluruh progres telah direset.');
  }

  scrollToGroup(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  displayToast(message: string) {
    this.toastMessage.set(message);
    this.showToast.set(true);
    setTimeout(() => this.showToast.set(false), 3000);
  }
}