import { WritableSignal } from '@angular/core';

export type ItemStatus = 'completed' | 'not-completed';

export interface ChecklistItem {
  id: string;
  text: string;
  evidence: string;
  status: WritableSignal<ItemStatus>;
  userEvidence: WritableSignal<string>;
  userFile: WritableSignal<{ name: string; content: string } | null>;
}

export interface ChecklistGroup {
  id: string;
  sanitizedId: string;
  title: string;
  description: string;
  items: ChecklistItem[];
}
