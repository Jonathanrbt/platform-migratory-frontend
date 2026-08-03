/**
 * Utility for safe localStorage access with error handling and consistent naming.
 * Helps prevent runtime errors due to malformed JSON or restricted browser settings.
 */

export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      try {
        return JSON.parse(item) as T;
      } catch {
        // If it's not valid JSON, return the raw string (useful for old tokens)
        return item as unknown as T;
      }
    } catch (error) {
      console.error(`Error reading key "${key}" from storage:`, error);
      return null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing key "${key}" to storage:`, error);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing key "${key}" from storage:`, error);
    }
  },

  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};

export const STORAGE_KEYS = {
  USER: 'user',
  TOKEN: 'token',
  THEME: 'pm-theme',
} as const;
