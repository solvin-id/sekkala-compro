// Locale switcher refs:
// - Paraglide docs: https://inlang.com/m/gerre34r/library-inlang-paraglideJs
// - Router example: https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#switching-locale
import { getLocale, locales, setLocale } from '@/paraglide/runtime'
import { m } from '@/paraglide/messages'

export default function ParaglideLocaleSwitcher() {
  const currentLocale = getLocale()

  return (
    <div className="flex gap-2 items-center" aria-label={m.language_label()}>
      <span className="opacity-85 text-ink dark:text-paper">
        {m.current_locale({ locale: currentLocale })}
      </span>
      <div className="flex gap-1">
        {locales.map((locale) => (
          <button
            key={locale}
            onClick={() => setLocale(locale)}
            aria-pressed={locale === currentLocale}
            className={`
              cursor-pointer px-3 py-1.5 rounded-full border transition-colors
              ${
                locale === currentLocale
                  ? 'bg-ink dark:bg-paper text-paper dark:text-ink border-ink dark:border-paper font-bold'
                  : 'bg-transparent border-parchment/30 dark:border-parchment/20 text-ink dark:text-paper font-medium'
              }
              tracking-wide
            `}
          >
            {locale.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}
