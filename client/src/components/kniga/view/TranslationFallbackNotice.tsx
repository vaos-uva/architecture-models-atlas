/**
 * ident: client.components.kniga.view.translation-fallback-notice
 * category: view
 * purpose: render
 * role: feedback
 * semantic: translation
 * universe: kniga
 */

import type { TranslationResolution } from "@/components/ozco/abstract/foundation/multilingual";
import { atlasUiCopy } from "@/components/kniga/data/ui-copy";

type TranslationFallbackNoticeProps = {
  resolution: TranslationResolution;
  compact?: boolean;
};

export function TranslationFallbackNotice({ resolution, compact = false }: TranslationFallbackNoticeProps) {
  if (resolution.status === "translated") return null;

  const unavailable = resolution.status === "unavailable";
  const label = unavailable
    ? resolution.requestedLocale === "rus" ? "Перевод отсутствует" : "Translation unavailable"
    : resolution.requestedLocale === "rus" ? "Английский fallback" : "English fallback";
  const uiLocale = resolution.requestedLocale === "rus" ? "ru" : "en";
  const description = unavailable ? atlasUiCopy[uiLocale].unavailableDescription : atlasUiCopy[uiLocale].fallbackDescription;

  return (
    <span
      className={`translation-fallback translation-fallback-${unavailable ? "unavailable" : "fallback"}${compact ? " translation-fallback-compact" : ""}`}
      title={description}
      role="status"
      aria-label={description}
    >
      {label}
    </span>
  );
}
