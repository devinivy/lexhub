'use client'

import clsx from '@/util/clsx'
import { useSearchSuggestions } from './useSearchSuggestions'
import { useRouter } from 'next/navigation'
import Spinner from '@/components/Spinner'

import { useEffect, useId, useReducer, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

type State = {
  isOpen: boolean
  activeIndex: number
}

type Action =
  | { type: 'open' }
  | { type: 'close' }
  | { type: 'resetActive' }
  | { type: 'setActive'; index: number }
  | { type: 'moveActive'; delta: 1 | -1; itemCount: number }

const initialState: State = {
  isOpen: false,
  activeIndex: -1,
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'open':
      return { ...state, isOpen: true }
    case 'close':
      return { isOpen: false, activeIndex: -1 }
    case 'resetActive':
      return { ...state, activeIndex: -1 }
    case 'setActive':
      return { ...state, activeIndex: action.index }
    case 'moveActive': {
      if (action.itemCount <= 0) return state
      const nextBase =
        state.activeIndex < 0
          ? action.delta === 1
            ? 0
            : action.itemCount - 1
          : state.activeIndex + action.delta
      const next = Math.max(0, Math.min(nextBase, action.itemCount - 1))
      return { ...state, activeIndex: next, isOpen: true }
    }
  }
}

export interface SearchProps {
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  placeholder?: string
  buttonText?: string
  alwaysActive?: boolean
  autoFocus?: boolean
}

export default function Search(props: SearchProps) {
  const {
    onChange,
    onSearch,
    placeholder = 'Which Lexicon are you looking for?',
    buttonText = 'Search',
    alwaysActive = false,
    autoFocus = false,
  } = props

  const router = useRouter()

  const listboxId = useId()
  const inputRef = useRef<HTMLInputElement | null>(null)

  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [state, dispatch] = useReducer(reducer, initialState)
  const close = () => dispatch({ type: 'close' })
  const open = () => dispatch({ type: 'open' })

  useEffect(() => {
    dispatch({ type: 'resetActive' })
  }, [value])

  // Scroll active suggestion into view when navigating with arrow keys
  useEffect(() => {
    if (state.activeIndex >= 0) {
      const activeElement = document.getElementById(
        `${listboxId}-${state.activeIndex}`,
      )
      activeElement?.scrollIntoView({ block: 'nearest' })
    }
  }, [state.activeIndex, listboxId])

  const handleChange = (next: string) => {
    setValue(next)
    onChange?.(next)
  }

  const handleSearch = () => {
    if (onSearch) {
      onSearch(value)
    } else if (value.trim()) {
      router.push(`/${value.trim()}`)
    }
  }

  const inputHasValue = value.trim().length > 0

  const { suggestions, isLoading, error } = useSearchSuggestions(value, {
    enabled: state.isOpen && inputHasValue,
    limit: 20,
  })

  const commitSelection = (next: string) => {
    handleChange(next)
    close()
    // Navigate immediately when selecting a suggestion
    if (onSearch) {
      onSearch(next)
    } else {
      router.push(`/${next}`)
    }
  }

  const showPopup = state.isOpen && inputHasValue
  const isActive = alwaysActive || isFocused || inputHasValue
  const showLoading = isActive && isLoading && inputHasValue

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    switch (e.key) {
      case 'Enter':
        if (
          showPopup &&
          state.activeIndex >= 0 &&
          state.activeIndex < suggestions.length
        ) {
          commitSelection(suggestions[state.activeIndex])
          return
        }
        e.preventDefault()
        close()
        handleSearch()
        return
      case 'Escape':
        close()
        return
      case 'ArrowDown':
        e.preventDefault()
        dispatch({
          type: 'moveActive',
          delta: 1,
          itemCount: suggestions.length,
        })
        return
      case 'ArrowUp':
        e.preventDefault()
        dispatch({
          type: 'moveActive',
          delta: -1,
          itemCount: suggestions.length,
        })
        return
    }
  }

  return (
    <form
      className="relative flex-[1_0_auto] lg:max-w-[var(--container-sm)]"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        close()
        handleSearch()
      }}
    >
      <div
        className={clsx(
          'flex items-stretch gap-2 bg-white dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 rounded-lg shadow-none min-h-16 p-2 transition-all duration-200',
          showPopup && 'rounded-b-none transition-[border-radius] duration-0',
          isActive && 'border-zinc-900/20 dark:border-white/20',
        )}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={value}
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={showPopup}
          aria-controls={listboxId}
          aria-activedescendant={
            showPopup && state.activeIndex >= 0
              ? `${listboxId}-${state.activeIndex}`
              : undefined
          }
          onChange={(e) => {
            handleChange(e.target.value)
            open()
          }}
          onFocus={() => {
            setIsFocused(true)
            open()
          }}
          onBlur={() => {
            setIsFocused(false)
            close()
          }}
          onKeyDown={handleKeyDown}
          className="flex-1 ml-2 text-lg text-zinc-900 dark:text-white border-none outline-none bg-transparent placeholder:text-zinc-500"
          autoFocus={autoFocus}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          className={clsx(
            'py-2 px-5 text-base font-medium rounded-md border-none cursor-pointer transition-all duration-200 whitespace-nowrap min-w-20 flex items-center justify-center',
            isActive
              ? 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-blue-400/10 dark:text-blue-400 dark:shadow-[inset_0_0_0_1px_rgb(96_165_250/0.2)] dark:hover:text-blue-300 dark:hover:shadow-[inset_0_0_0_1px_#93c5fd]'
              : 'bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-600',
          )}
          type="submit"
        >
          {showLoading ? <Spinner size={16} /> : buttonText}
        </button>
      </div>

      {showPopup && (
        <div className="absolute left-0 right-0 top-full max-h-80 overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-900/[0.075] dark:border-zinc-800 border-t-0 rounded-b-lg shadow-md px-3 z-10" role="listbox" id={listboxId}>
          {error && <div className="py-2 text-zinc-500 dark:text-zinc-400 text-sm">{error}</div>}

          {!error && isLoading && suggestions.length === 0 && (
            <div className="py-2 text-zinc-500 dark:text-zinc-400 text-sm">Loading...</div>
          )}

          {!error && !isLoading && suggestions.length === 0 && (
            <div className="py-2 text-zinc-500 dark:text-zinc-400 text-sm">No matches</div>
          )}

          {suggestions.map((item, index) => (
            <button
              id={`${listboxId}-${index}`}
              key={item}
              type="button"
              tabIndex={-1}
              className={clsx(
                'w-full text-left py-2 border-none bg-transparent cursor-pointer text-zinc-900 dark:text-white text-sm [&:not(:last-child)]:border-b [&:not(:last-child)]:border-zinc-100 dark:[&:not(:last-child)]:border-zinc-800 hover:text-blue-500',
                index === state.activeIndex && 'text-blue-500',
              )}
              onMouseEnter={() => dispatch({ type: 'setActive', index })}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => commitSelection(item)}
              role="option"
              aria-selected={index === state.activeIndex}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
