/**
 * localStorage kan in Safari (privé-modus, "alle cookies blokkeren", iframes) een fout gooien,
 * zowel bij lezen als schrijven. Deze wrapper slikt die fouten in en houdt de app werkend.
 */
export const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* opslag niet beschikbaar: voortgang blijft alleen in het geheugen */
    }
  },
  removeItem: (key: string): void => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* zie hierboven */
    }
  },
};
