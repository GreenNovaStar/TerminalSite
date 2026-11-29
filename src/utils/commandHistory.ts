// Log of executed commands, shared by arrow-key recall and the `history`
// command. Persisted so recall survives reloads.
const STORAGE_KEY = 'commandHistory';
const MAX_ENTRIES = 100;

// Storage can be unavailable (privacy modes) or hold junk from older versions.
const load = (): string[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed)
      ? parsed.filter((entry) => typeof entry === 'string')
      : [];
  } catch {
    return [];
  }
};

const log: string[] = load();

export const recordCommand = (command: string) => {
  log.push(command);
  if (log.length > MAX_ENTRIES) {
    log.splice(0, log.length - MAX_ENTRIES);
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Keep the in-memory log even if it can't be saved.
  }
};

export const getCommandHistory = (): string[] => [...log];
