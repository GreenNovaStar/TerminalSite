// Commands that only print output. Anything that opens windows or has other
// side effects (e.g. `sudo`) must not be triggerable from a shared link.
const ALLOWED = new Set([
  'about',
  'contact',
  'education',
  'experience',
  'help',
  'neofetch',
  'projects',
  'skills',
  'sumfetch',
  'theme',
  'uses',
  'weather',
  'whois',
]);

// Reads `?cmd=projects` (or `?cmd=theme+nord`) from a URL query string.
export const getDeepLinkCommand = (search: string): string | null => {
  const command = new URLSearchParams(search).get('cmd')?.trim();
  if (!command) return null;
  const name = command.split(/\s+/)[0].toLowerCase();
  return ALLOWED.has(name) ? command : null;
};
