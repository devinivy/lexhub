'use client'

import { useState, useEffect, ChangeEvent } from 'react'

const COOKIE_NAME = 'NEXT_LOCALE'
const DEFAULT_LOCALE = 'en'

function getLocaleFromCookie(): string {
  if (typeof document === 'undefined') return DEFAULT_LOCALE
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`))
  return match ? match[1] : DEFAULT_LOCALE
}

export default function LanguageChanger() {
  const [locale, setLocale] = useState(DEFAULT_LOCALE)

  useEffect(() => {
    setLocale(getLocaleFromCookie())
  }, [])

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value

    // Set cookie consistent with atproto site
    const days = 30
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    document.cookie = `${COOKIE_NAME}=${newLocale};expires=${date.toUTCString()};path=/`

    setLocale(newLocale)
  }

  return (
    <select
      aria-label="Language"
      onChange={handleChange}
      value={locale}
      className="block w-full appearance-none rounded-md border-0 py-1.5 pl-3 pr-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700"
    >
      <option value="en">English</option>
      <option value="pt">Português</option>
      <option value="ja">日本語</option>
      <option value="ko">한국어</option>
    </select>
  )
}
