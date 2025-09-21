import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChecklistItem } from '../../models/checklist.model';

@Component({
  selector: 'app-evidence-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (show()) {
      <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-40" (click)="closeModal()">
        <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white" (click)="$event.stopPropagation()">
          <div class="flex justify-between items-start p-4 rounded-t border-b">
            <h3 class="text-lg font-semibold text-gray-900">
              Detail Eviden
            </h3>
            <button type="button" (click)="closeModal()" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
            </button>
          </div>
          <div class="p-6 space-y-6">
            <div class="space-y-2">
              <p class="text-sm font-semibold text-gray-700">Teks Standar:</p>
              <p class="text-base leading-relaxed text-gray-600">{{ item().text }}</p>
            </div>
            <div class="space-y-2">
              <p class="text-sm font-semibold text-gray-700">Eviden yang Dibutuhkan (R/D/O/W/S):</p>
              <p class="text-base leading-relaxed text-gray-500 whitespace-pre-wrap">{{ item().evidence }}</p>
            </div>
          </div>
          <div class="flex items-center justify-end p-4 border-t border-gray-200 rounded-b">
            <button (click)="closeModal()" type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Tutup</button>
          </div>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EvidenceModalComponent {
  show = input.required<boolean>();
  item = input.required<ChecklistItem>();
  close = output<void>();

  closeModal() {
    this.close.emit();
  }
}
