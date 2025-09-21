import { Injectable, signal } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { ChecklistItem } from '../models/checklist.model';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private ai: GoogleGenAI | null = null;
  readonly apiKeyIsMissing = signal(false);

  constructor() {
    // Use the API key from environment variables.
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
      this.apiKeyIsMissing.set(true);
      console.error("Gemini API key is not configured. Please set the API_KEY environment variable.");
    } else {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  async generateSummary(incompleteItems: ChecklistItem[], completedItems: ChecklistItem[]): Promise<string> {
    if (this.apiKeyIsMissing() || !this.ai) {
      return 'Kunci API Google Gemini tidak dikonfigurasi. Silakan atur variabel lingkungan API_KEY untuk menggunakan fitur ini.';
    }
    
    const model = 'gemini-2.5-flash';

    const incompleteText = incompleteItems.length > 0
      ? incompleteItems.map(item => `- ${item.id}) ${item.text}`).join('\n')
      : 'Tidak ada.';

    const completedText = completedItems.length > 0
      ? completedItems.map(item => `- ${item.id}) ${item.text}`).join('\n')
      : 'Tidak ada.';

    const systemInstruction = `Anda adalah seorang konsultan ahli akreditasi rumah sakit di Indonesia, dengan spesialisasi pada standar Manajemen Rekam Medis dan Informasi Kesehatan (MRMIK). Tugas Anda adalah menganalisis status kepatuhan berdasarkan ceklis yang diberikan dan memberikan ringkasan eksekutif yang jelas dan actionable.`;

    const userPrompt = `
      Berikut adalah status kepatuhan saat ini:

      **Elemen yang BELUM TERPENUHI (Incomplete):**
      ${incompleteText}

      **Elemen yang SUDAH TERPENUHI (Completed):**
      ${completedText}

      **Instruksi:**
      1.  **Ringkasan Eksekutif:** Berikan ringkasan singkat mengenai status kepatuhan MRMIK secara keseluruhan.
      2.  **Area Prioritas untuk Perbaikan:** Identifikasi 2-3 area paling kritis yang perlu segera ditangani berdasarkan daftar item yang belum terpenuhi. Jelaskan mengapa area-area ini penting.
      3.  **Rekomendasi Actionable:** Untuk setiap area prioritas, berikan 1-2 langkah konkret atau rekomendasi yang bisa diambil oleh manajemen rumah sakit untuk memenuhi standar tersebut.
      4.  **Poin Kuat:** Sebutkan secara singkat kekuatan atau area yang sudah baik berdasarkan item-item yang telah terpenuhi.
      5.  **Penutup:** Berikan kalimat penutup yang memotivasi untuk perbaikan berkelanjutan.

      Gunakan format Markdown untuk membuat output yang terstruktur dengan baik (misalnya, gunakan heading, bold, dan list).
    `;

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
          systemInstruction: systemInstruction,
        }
      });
      return response.text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      return 'Gagal menghasilkan ringkasan. Terjadi masalah saat menghubungi layanan AI.';
    }
  }
}