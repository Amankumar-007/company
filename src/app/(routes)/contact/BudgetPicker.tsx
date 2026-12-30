'use client'

import { useCallback, useRef, useState } from 'react'
import { WobbleLine } from '@/components/ui/WobbleLine'

// Slider stops per currency. All lists have the same length, so changing the
// currency keeps the handles where they are. Typed amounts can be anything.
const STOPS = {
  INR: [25000, 50000, 75000, 100000, 150000, 200000, 300000, 400000, 500000, 750000, 1000000, 1500000, 2000000, 3000000, 5000000],
  USD: [500, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000],
  EUR: [500, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000],
  GBP: [500, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000],
  AUD: [750, 1500, 2000, 3000, 4500, 6000, 7500, 10000, 15000, 20000, 30000, 45000, 60000, 75000, 100000],
}
const LAST = STOPS.INR.length - 1
const START = { from: 1, to: 5 } // where the handles rest before anything is chosen
const LABELS = { INR: 'INR (₹)', USD: 'USD ($)', EUR: 'EUR (€)', GBP: 'GBP (£)', AUD: 'AUD (A$)' }

export type Currency = keyof typeof STOPS
export type Budget = { from: number; to: number }

const number = (value: number, currency: Currency) => value.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')
const money = (value: number, currency: Currency) =>
  value.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency, maximumFractionDigits: 0 })

/** What the visitor chose, in words. The top slider stop means "or more". */
export function formatBudget(budget: Budget | null, currency: Currency): string {
  if (!budget || (!budget.from && !budget.to)) return ''
  const { from, to } = budget
  const more = to === STOPS[currency][LAST] ? '+' : ''
  if (!from) return `Up to ${money(to, currency)}${more}`
  if (!to) return `From ${money(from, currency)}`
  if (from === to) return money(to, currency) + more
  return `${money(Math.min(from, to), currency)} – ${money(Math.max(from, to), currency)}${more}`
}

function nearestStop(value: number, currency: Currency): number {
  const stops = STOPS[currency]
  return stops.reduce((best, stop, i) => (Math.abs(stop - value) < Math.abs(stops[best] - value) ? i : best), 0)
}

interface Props {
  currency: Currency
  value: Budget | null
  onChange: (value: Budget | null) => void
  onCurrencyChange: (currency: Currency) => void
}

export default function BudgetPicker({ currency, value, onChange, onCurrencyChange }: Props) {
  const stops = STOPS[currency]
  const [active, setActive] = useState<'from' | 'to'>('to')
  const plucks = useRef<Array<(ratio?: number) => void>>([])
  const lastPluck = useRef(0)

  const from = value?.from ? nearestStop(value.from, currency) : value ? 0 : START.from
  const to = value?.to ? nearestStop(value.to, currency) : value ? LAST : START.to

  // The grey string and the coloured part on top of it get the same pluck, so
  // they move as one line.
  const pluck = (index: number, force = false) => {
    if (!force && performance.now() - lastPluck.current < 120) return
    lastPluck.current = performance.now()
    plucks.current.forEach((trigger) => trigger(index / LAST))
  }
  const registerBase = useCallback((fn: (ratio?: number) => void) => { plucks.current[0] = fn }, [])
  const registerRange = useCallback((fn: (ratio?: number) => void) => { plucks.current[1] = fn }, [])

  const slide = (side: 'from' | 'to', index: number) => {
    // A handle that reaches the other one pushes it along, so neither gets stuck.
    const next = side === 'from' ? { from: index, to: Math.max(index, to) } : { from: Math.min(index, from), to: index }
    setActive(side)
    onChange({ from: stops[next.from], to: stops[next.to] })
    pluck(next[side])
  }

  const type = (side: 'from' | 'to', text: string) => {
    const amount = Math.min(Number(text.replace(/\D/g, '')) || 0, 9999999999)
    const next = { from: value?.from ?? 0, to: value?.to ?? 0, [side]: amount }
    onChange(next.from || next.to ? next : null)
  }

  // "From" larger than "to" is only a problem once typing is finished.
  const settle = () => {
    if (value && value.from && value.to && value.from > value.to) onChange({ from: value.to, to: value.from })
  }

  const changeCurrency = (next: Currency) => {
    onCurrencyChange(next)
    if (value) onChange({
      from: value.from && STOPS[next][nearestStop(value.from, currency)],
      to: value.to && STOPS[next][nearestStop(value.to, currency)],
    })
  }

  const summary = formatBudget(value, currency)
  const left = (from / LAST) * 100
  const right = 100 - (to / LAST) * 100

  return (
    <div role="group" aria-labelledby="budget-heading">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 id="budget-heading" className="text-xl font-medium">Project budget</h2>
        <select
          aria-label="Currency"
          value={currency}
          onChange={(e) => changeCurrency(e.target.value as Currency)}
          className="px-4 py-2 border-2 border-gray-300 rounded-full focus:border-black focus:outline-none bg-white text-base font-medium"
        >
          {Object.entries(LABELS).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
        </select>
      </div>

      <p aria-live="polite" className="flex min-h-10 items-end sm:min-h-16 text-2xl sm:text-5xl font-bold tracking-tight leading-tight tabular-nums">
        {summary || <span className="text-gray-600 font-normal text-lg sm:text-2xl tracking-normal">Drag a handle or type an amount</span>}
      </p>

      {/* The string: two range inputs over a line that wobbles when a handle moves */}
      <div className="budget-slider relative h-16 mt-6 mx-3.5">
        <div className="absolute inset-x-0 top-1/2">
          <WobbleLine isFocused={false} onRegisterTrigger={registerBase} colorClassName="text-gray-300" strokeWidth={3} />
        </div>
        <div className="absolute inset-x-0 top-1/2 h-0">
          <div className="absolute inset-x-0 -inset-y-10" style={{ clipPath: `inset(0 ${right}% 0 ${left}%)` }}>
            <div className="absolute inset-x-0 top-1/2">
              <WobbleLine isFocused onRegisterTrigger={registerRange} colorClassName={value ? 'text-[#DE5D26]' : 'text-gray-400'} strokeWidth={6} />
            </div>
          </div>
        </div>
        {(['from', 'to'] as const).map((side) => (
          <input
            key={side}
            type="range"
            min={0}
            max={LAST}
            step={1}
            value={side === 'from' ? from : to}
            aria-label={side === 'from' ? 'Budget from' : 'Budget to'}
            aria-valuetext={money(stops[side === 'from' ? from : to], currency)}
            onChange={(e) => slide(side, Number(e.target.value))}
            onPointerDown={() => setActive(side)}
            onPointerUp={() => pluck(side === 'from' ? from : to, true)}
            style={{ zIndex: active === side ? 3 : 2 }}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 sm:gap-10 mt-2">
        {(['from', 'to'] as const).map((side) => (
          <AmountInput key={side} side={side} currency={currency} value={value?.[side] ?? 0} onType={type} onDone={settle} />
        ))}
      </div>

      {/* Keeps its space while hidden, so the form doesn't jump on the first drag */}
      <button type="button" onClick={() => onChange(null)} className={`mt-5 text-sm text-gray-600 underline underline-offset-4 hover:text-black ${value ? '' : 'invisible'}`}>
        Clear, I&apos;m not sure yet
      </button>
    </div>
  )
}

function AmountInput({ side, currency, value, onType, onDone }: {
  side: 'from' | 'to'
  currency: Currency
  value: number
  onType: (side: 'from' | 'to', text: string) => void
  onDone: () => void
}) {
  const [focused, setFocused] = useState(false)
  const trigger = useRef<((ratio?: number) => void) | null>(null)
  const register = useCallback((fn: (ratio?: number) => void) => { trigger.current = fn }, [])
  const symbol = money(0, currency).replace(/[\d\s]/g, '')

  return (
    <label className="block relative group">
      <span className="text-sm text-gray-600">{side === 'from' ? 'From' : 'To'}</span>
      <span className="flex items-baseline gap-1.5 text-xl">
        <span className="text-gray-500">{symbol}</span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          aria-label={`Budget ${side}, amount`}
          placeholder={side === 'from' ? 'Minimum' : 'Maximum'}
          value={value ? number(value, currency) : ''}
          onChange={(e) => onType(side, e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault() }}
          onFocus={() => { setFocused(true); trigger.current?.(0.5) }}
          onBlur={() => { setFocused(false); onDone() }}
          className="w-full min-w-0 py-3 bg-transparent border-0 focus:outline-none placeholder-gray-400 tabular-nums"
        />
      </span>
      <WobbleLine isFocused={focused} onRegisterTrigger={register} />
    </label>
  )
}
