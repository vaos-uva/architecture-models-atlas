/**
 * ident: client.components.kniga.data.locale-preference-test
 * category: test
 * purpose: validate
 * role: regression
 * semantic: browser-storage
 * universe: kniga
 */

import { describe, expect, it } from "vitest";
import { DEFAULT_ATLAS_LOCALE, KNIGA_LOCALE_STORAGE_KEY, readLocalePreference, writeLocalePreference } from "./locale-preference";

function memoryStorage(initial?: string) {
  let value = initial;
  return {
    getItem: () => value ?? null,
    setItem: (_key: string, next: string) => { value = next; },
  };
}

describe("locale preference", () => {
  it("reads and writes only the supported locales under the stable key", () => {
    const storage = memoryStorage("ru");
    expect(readLocalePreference(storage)).toBe("ru");
    expect(writeLocalePreference("en", storage)).toBe(true);
    expect(readLocalePreference(storage)).toBe("en");
    expect(KNIGA_LOCALE_STORAGE_KEY).toBe("kniga.ui.locale");
  });

  it("falls back to English for missing or corrupt values", () => {
    expect(readLocalePreference(memoryStorage("fr"))).toBe(DEFAULT_ATLAS_LOCALE);
    expect(readLocalePreference(memoryStorage(""))).toBe(DEFAULT_ATLAS_LOCALE);
    expect(readLocalePreference(null)).toBe(DEFAULT_ATLAS_LOCALE);
  });

  it("does not throw when browser storage is unavailable", () => {
    const unavailable = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("blocked"); },
    };
    expect(readLocalePreference(unavailable)).toBe(DEFAULT_ATLAS_LOCALE);
    expect(writeLocalePreference("ru", unavailable)).toBe(false);
    expect(writeLocalePreference("ru", null)).toBe(false);
  });
});
