import { Component, ChangeDetectionStrategy, input, output, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { parse } from 'marked';
import DOMPurify from 'dompurify';
import html2pdf from 'html2pdf.js';

@Component({
  selector: 'app-summary-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SummaryModalComponent {
  show = input.required<boolean>();
  summary = input<string>('');
  loading = input<boolean>(false);
  close = output<void>();

  isDownloading = signal(false);

  sanitizedHtml = computed(() => {
    const summaryText = this.summary();
    if (summaryText) {
      const rawHtml = parse(summaryText) as string;
      return DOMPurify.sanitize(rawHtml);
    }
    return '';
  });

  closeModal() {
    this.close.emit();
  }

  async downloadPdf() {
    this.isDownloading.set(true);
    const element = document.getElementById('summary-content-container');
    
    if (!element) {
      console.error('Summary content element not found');
      this.isDownloading.set(false);
      return;
    }

    const options = {
      margin: 0.75,
      filename: 'Ringkasan-Audit-MRMIK.pdf',
      // FIX: Use 'as const' to assert the literal type 'jpeg' for image.type.
      // This resolves the TypeScript error where 'string' is not assignable to '"jpeg" | "png" | "webp"'.
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      // FIX: Use 'as const' to assert the literal type 'portrait' for jsPDF.orientation.
      // This resolves the TypeScript error where 'string' is not assignable to type '"portrait" | "landscape"'.
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' as const }
    };

    try {
      // The previous attempt using the shortcut `html2pdf(element, options)` still resulted
      // in an "x is not a function" error. Reverting to the standard chained API call,
      // which is the documented and more robust way to control the PDF generation process.
      // This ensures all steps are explicitly called and awaited correctly.
      await html2pdf().from(element).set(options).save();
    } catch(error) {
      console.error('Error generating PDF:', error);
    } finally {
      this.isDownloading.set(false);
    }
  }
}