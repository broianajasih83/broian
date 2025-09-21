import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChecklistItem } from '../../models/checklist.model';
import { EvidenceModalComponent } from '../evidence-modal/evidence-modal.component';

@Component({
  selector: 'app-checklist-item',
  standalone: true,
  imports: [CommonModule, EvidenceModalComponent],
  template: `
    <div 
      class="rounded-lg transition-all duration-300"
      [class.bg-white]="item().status() === 'not-completed'"
      [class.shadow-md]="item().status() === 'not-completed'"
      [class.bg-green-50]="item().status() === 'completed'"
      [class.border]="item().status() === 'completed' || isExpanded()"
      [class.border-green-200]="item().status() === 'completed' && !isExpanded()"
      [class.border-blue-500]="isExpanded()"
      [class.shadow-lg]="isExpanded()"
    >
      <!-- Header -->
      <div class="flex items-start space-x-4 p-4 cursor-pointer" (click)="itemClicked.emit()">
        <div class="flex-shrink-0 pt-1" (click)="$event.stopPropagation()">
          <button 
            (click)="toggleStatus()"
            class="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
            [class.bg-green-500]="item().status() === 'completed'"
            [class.hover:bg-green-600]="item().status() === 'completed'"
            [class.border-2]="item().status() === 'not-completed'"
            [class.border-gray-300]="item().status() === 'not-completed'"
            [class.hover:bg-gray-100]="item().status() === 'not-completed'"
            [attr.aria-label]="item().status() === 'completed' ? 'Tandai sebagai belum selesai' : 'Tandai sebagai selesai'"
            [disabled]="item().status() === 'not-completed' && !item().userEvidence() && !item().userFile()"
            [class.cursor-not-allowed]="item().status() === 'not-completed' && !item().userEvidence() && !item().userFile()"
          >
            @if (item().status() === 'completed') {
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            }
          </button>
        </div>

        <div class="flex-grow">
          <p class="text-gray-800">{{ item().id }}) {{ item().text }}</p>
          <button (click)="$event.stopPropagation(); openEvidenceModal()" class="text-sm text-blue-600 hover:underline mt-1">
            Lihat Detail Eviden
          </button>
        </div>

        <div class="flex-shrink-0 self-center">
            <svg class="w-5 h-5 text-gray-400 transition-transform duration-300" [class.rotate-180]="isExpanded()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
        </div>
      </div>

      <!-- Collapsible Body -->
      @if (isExpanded()) {
        <div class="px-4 pb-4" (click)="$event.stopPropagation()">
          <div class="border-t pt-4">
            <div class="mt-0">
              <label [for]="'evidence-text-' + item().id" class="block text-sm font-medium text-gray-700 mb-1">Eviden Teks:</label>
              <textarea 
                [id]="'evidence-text-' + item().id"
                [value]="item().userEvidence()" 
                (input)="onUserEvidenceChange($event)"
                rows="2" 
                class="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tuliskan catatan atau path ke dokumen di sini..."
              ></textarea>
            </div>

            <div class="mt-4">
              <label [for]="'evidence-file-' + item().id" class="block text-sm font-medium text-gray-700 mb-1">Unggah Eviden:</label>
              @if (item().userFile(); as userFile) {
                <div class="flex items-center justify-between p-2 bg-gray-100 rounded-md">
                  <span class="text-sm text-gray-700 truncate">{{ userFile.name }}</span>
                  <button (click)="removeFile()" class="text-red-500 hover:text-red-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
                </div>
              } @else {
                <input 
                  [id]="'evidence-file-' + item().id"
                  type="file" 
                  (change)="handleFileInput($event)"
                  class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              }
            </div>
            
            <!-- Navigation Buttons -->
            <div class="mt-6 pt-4 border-t flex justify-between items-center">
              <button 
                (click)="previousClicked.emit()" 
                [disabled]="isFirstItem()"
                class="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 border border-slate-300 rounded-lg shadow-sm hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
                <span>Sebelumnya</span>
              </button>
              <button 
                (click)="nextClicked.emit()" 
                [disabled]="isLastItem()"
                class="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 border border-slate-300 rounded-lg shadow-sm hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed">
                <span>Berikutnya</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

          </div>
        </div>
      }
    </div>

    <app-evidence-modal 
      [show]="showEvidenceModal()" 
      [item]="item()"
      (close)="closeEvidenceModal()"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChecklistItemComponent {
  item = input.required<ChecklistItem>();
  isExpanded = input.required<boolean>();
  isFirstItem = input.required<boolean>();
  isLastItem = input.required<boolean>();
  
  requestStatusChange = output<ChecklistItem>();
  itemClicked = output<void>();
  previousClicked = output<void>();
  nextClicked = output<void>();

  showEvidenceModal = signal(false);

  toggleStatus() {
    if (this.item().status() === 'completed') {
      this.requestStatusChange.emit(this.item());
    } else {
      // Logic to complete is handled by evidence input/file upload
      if (this.item().userEvidence() || this.item().userFile()) {
        this.item().status.set('completed');
      }
    }
  }

  handleFileInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      const file = target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        this.item().userFile.set({ name: file.name, content });
        this.item().status.set('completed');
      };
      reader.readAsDataURL(file);
    }
  }

  onUserEvidenceChange(event: Event) {
    const target = event.target as HTMLTextAreaElement;
    this.item().userEvidence.set(target.value);
    if (target.value) {
      this.item().status.set('completed');
    } else if (!this.item().userFile()) {
      this.item().status.set('not-completed');
    }
  }
  
  removeFile() {
    this.item().userFile.set(null);
    if (!this.item().userEvidence()) {
      this.item().status.set('not-completed');
    }
  }

  openEvidenceModal() {
    this.showEvidenceModal.set(true);
  }

  closeEvidenceModal() {
    this.showEvidenceModal.set(false);
  }
}