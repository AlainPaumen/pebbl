import * as m from '@/paraglide/messages.js'
import { availableLanguageTags, languageTag, onSetLanguageTag, setLanguageTag } from '@/paraglide/runtime.js'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createFileRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [currentLocale, setCurrentLocale] = useState(languageTag())

  useEffect(() => {
    onSetLanguageTag((newLocale) => {
      setCurrentLocale(newLocale)
    })
  }, [])

  const handleSetLocale = (locale: 'en' | 'nl' | 'fr') => {
    setLanguageTag(locale)
  }

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-bold">{m.welcome_message()}</h1>
        <p className="mt-2">{m.app_title()}</p>

        <div className="mt-4">
          <p className="text-sm text-gray-600">Current locale: {currentLocale}</p>
          <div className="mt-2 flex gap-2">
            {availableLanguageTags.map((locale) => (
              <button
                key={locale}
                onClick={() => handleSetLocale(locale)}
                className={`px-3 py-1 rounded ${currentLocale === locale
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
              >
                {locale.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 bg-green-500 text-white rounded">
            {m.button_save()}
          </button>
          <button className="px-4 py-2 bg-gray-500 text-white rounded">
            {m.button_cancel()}
          </button>
        </div>
      </div>
      <ReactQueryDevtools buttonPosition="top-right" />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  )
}



