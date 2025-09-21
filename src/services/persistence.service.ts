import { Injectable } from '@angular/core';
import { ItemStatus } from '../models/checklist.model';

export interface SavedItemState {
  status: ItemStatus;
  userEvidence: string;
  userFile: { name: string; content: string } | null;
}

@Injectable({
  providedIn: 'root',
})
export class PersistenceService {
  private readonly STORAGE_KEY = 'mrmikChecklistState';

  saveState(state: { [key: string]: SavedItemState }): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving state to localStorage', e);
    }
  }

  loadState(): { [key: string]: SavedItemState } {
    try {
      const savedState = localStorage.getItem(this.STORAGE_KEY);
      if (!savedState) {
        return {};
      }
      const parsed = JSON.parse(savedState);

      // Simple check to see if we're dealing with the old format.
      // If any value is a string, it's the old format. Reset state.
      const firstKey = Object.keys(parsed)[0];
      if (firstKey && typeof parsed[firstKey] === 'string') {
        console.warn('Old storage format detected. State will be reset.');
        return {};
      }

      return parsed;
    } catch (e) {
      console.error('Error loading state from localStorage', e);
      return {};
    }
  }
}