import { useId, useMemo, useRef, useState } from 'react'

// Normalise Arabic/English text so "al malqa", "Malqa", "الملقا", "ملقا" all match.
function norm(s = '') {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, '') // Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/^(حي\s+)/, '')
    .replace(/(^|\s)ال/g, '$1')
    .replace(/(^|\s)(al|el|ar|as|ash|ad|an|at|az)[\s-]+/g, '$1')
    .replace(/[^\p{L}\p{N}]+/gu, '')
}

export default function DistrictSelect({ districts, lang, value, onChange, label, placeholder, noMatch, clearLabel }) {
  const listId = useId()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const sorted = useMemo(
    () => [...districts].sort((a, b) => a[lang].localeCompare(b[lang], lang)),
    [districts, lang],
  )

  const results = useMemo(() => {
    const q = norm(query)
    if (!q) return sorted
    return sorted.filter((d) => norm(d.en).includes(q) || norm(d.ar).includes(q))
  }, [sorted, query])

  const custom = query.trim()
  const options = results.length ? results : custom ? [{ en: custom, ar: custom, custom: true }] : []
  const display = value ? (value.custom ? value.en : value[lang]) : ''

  function choose(option) {
    onChange(option)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => Math.min(i + 1, options.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && open && options[active]) {
      e.preventDefault()
      choose(options[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <label htmlFor={`${listId}-input`} className="care-label">
        {label}
      </label>
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 start-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          enterKeyHint="search"
          className="care-input ps-10 pe-10"
          placeholder={display || placeholder}
          value={open ? query : display}
          onFocus={(e) => {
            setOpen(true)
            setActive(0)
            if (window.innerWidth < 768) {
              e.target.scrollIntoView({ block: 'start', behavior: 'smooth' })
            }
          }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
        />
        {value && !open ? (
          <button
            type="button"
            className="absolute top-1/2 -translate-y-1/2 end-3 rounded px-1.5 text-xs text-neutral-500 hover:text-black"
            onClick={() => onChange(null)}
          >
            {clearLabel}
          </button>
        ) : null}
      </div>

      {open && options.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 z-30 mt-1 max-h-60 overflow-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
        >
          {options.map((d, i) => (
            <li
              key={`${d.en}-${i}`}
              role="option"
              aria-selected={i === active}
              className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-[15px] ${
                i === active ? 'bg-[#f7f0dc]' : ''
              }`}
              onMouseDown={(e) => {
                e.preventDefault()
                choose(d)
              }}
              onMouseEnter={() => setActive(i)}
            >
              {d.custom ? (
                <span>
                  <span className="text-neutral-500">{noMatch} </span>“{d.en}”
                </span>
              ) : (
                <>
                  <span>{d[lang]}</span>
                  <span className="text-xs text-neutral-400">{lang === 'ar' ? d.en : d.ar}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
