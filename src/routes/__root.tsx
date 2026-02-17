import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import Header from '../components/Header'
import { SmoothScrollProvider } from '../components/providers/SmoothScrollProvider'
import { ThemeProvider } from '../components/providers/ThemeProvider'
import { ThemeSwitcher } from '../components/ThemeSwitcher'
import { PaperGrainOverlay } from '../components/landing/PaperGrainOverlay'
import { CustomCursor } from '../components/landing/CustomCursor'

import { getLocale } from '@/paraglide/runtime'
import * as m from '@/paraglide/messages'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  beforeLoad: async () => {
    // Other redirect strategies are possible; see
    // https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#offline-redirect
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', getLocale())
    }
  },

  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: m.meta_title(),
      },
      {
        name: 'description',
        content: m.meta_description(),
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body className="bg-paper text-ink dark:bg-ink dark:text-paper">
        <ThemeProvider>
          <SmoothScrollProvider>
            <PaperGrainOverlay />
            <CustomCursor />
            <Header />
            <ThemeSwitcher />
            {children}
            {import.meta.env.DEV && (
              <TanStackDevtools
                config={{
                  position: 'bottom-right',
                }}
                plugins={[
                  {
                    name: 'Tanstack Router',
                    render: <TanStackRouterDevtoolsPanel />,
                  },
                ]}
              />
            )}
          </SmoothScrollProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
