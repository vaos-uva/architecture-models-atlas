/**
 * ident: client.components.kniga.data.locale-preference
 * category: data
 * purpose: persist
 * role: locale-preference
 * semantic: browser-storage
 * universe: kniga
 */

import type { AtlasUiLocale } from "./ui-copy";

export const KNIGA_LOCALE_STORAGE_KEY = "kniga.ui.locale";
export const DEFAULT_ATLAS_LOCALE: AtlasUiLocale = "en";

const isAtlasUiLocale = (value: string | null): value is AtlasUiLocale => value === "en" || value === "ru";

type LocaleStorage = Pick<Storage, "getItem" | "setItem">;

export function readLocalePreference(storage?: LocaleStorage | null): AtlasUiLocale {
  if (!storage) return DEFAULT_ATLAS_LOCALE;
  try {
    const stored = storage.getItem(KNIGA_LOCALE_STORAGE_KEY);
    return isAtlasUiLocale(stored) ? stored : DEFAULT_ATLAS_LOCALE;
  } catch {
    return DEFAULT_ATLAS_LOCALE;
  }
}

export function writeLocalePreference(locale: AtlasUiLocale, storage?: LocaleStorage | null): boolean {
  if (!storage || !isAtlasUiLocale(locale)) return false;
  try {
    storage.setItem(KNIGA_LOCALE_STORAGE_KEY, locale);
    return true;
  } catch {
    return false;
  }
}

export function readBrowserLocalePreference(): AtlasUiLocale {
  if (typeof window === "undefined") return DEFAULT_ATLAS_LOCALE;
  try {
    return readLocalePreference(window.localStorage);
  } catch {
    return DEFAULT_ATLAS_LOCALE;
  }
}

export function writeBrowserLocalePreference(locale: AtlasUiLocale): boolean {
  if (typeof window === "undefined") return false;
  try {
    return writeLocalePreference(locale, window.localStorage);
  } catch {
    return false;
  }
}
