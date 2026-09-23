/** localStorage keys were renamed from the "elle-" prefix to "ella-" with the
 *  rebrand. Read through the new key first; if only the old one exists, move
 *  its value over so a returning visitor keeps their theme and language. */
export function readStored(key: string, legacyKey: string): string | null {
  try {
    const current = localStorage.getItem(key);
    if (current !== null) return current;
    const legacy = localStorage.getItem(legacyKey);
    if (legacy !== null) {
      localStorage.setItem(key, legacy);
      localStorage.removeItem(legacyKey);
    }
    return legacy;
  } catch {
    return null;
  }
}
