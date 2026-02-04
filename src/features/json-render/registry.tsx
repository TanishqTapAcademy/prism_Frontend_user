import { useMemo, useState } from 'react'
import type { ComponentRegistry, ComponentRenderProps } from '@json-render/react'

// Keep styles Tailwind-default friendly (no custom theme tokens required).
const baseClass = 'animate-in fade-in slide-in-from-bottom-1 duration-200'

function getCustomClass(props: Record<string, unknown>): string {
  return Array.isArray(props.className) ? (props.className as string[]).join(' ') : ''
}

// Minimal interactive state for Select (mirrors json-render demo approach).
let openSelect: string | null = null
let setOpenSelect: (v: string | null) => void = () => {}
let selectValues: Record<string, string> = {}
let setSelectValues: (fn: (prev: Record<string, string>) => Record<string, string>) => void = () => {}

export function useJsonRenderInteractiveState() {
  const [_openSelect, _setOpenSelect] = useState<string | null>(null)
  const [_selectValues, _setSelectValues] = useState<Record<string, string>>({})

  openSelect = _openSelect
  setOpenSelect = _setOpenSelect
  selectValues = _selectValues
  setSelectValues = _setSelectValues

  return { openSelect, selectValues }
}

function getOpenSelect() {
  return openSelect
}
function setOpenSelectValue(v: string | null) {
  setOpenSelect(v)
}
function getSelectValue(key: string) {
  return selectValues[key]
}
function setSelectValueForKey(key: string, value: string) {
  setSelectValues((prev) => ({ ...prev, [key]: value }))
}

// ---- Components (22) ----

export function Card({ element, children }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const maxWidth =
    props.maxWidth === 'sm'
      ? 'max-w-xs'
      : props.maxWidth === 'md'
        ? 'max-w-md'
        : props.maxWidth === 'lg'
          ? 'max-w-lg'
          : 'w-full'
  const centered = props.centered ? 'mx-auto' : ''

  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#0a0a0a] p-4 text-white ${maxWidth} ${centered} ${baseClass} ${custom}`}
    >
      {props.title ? <div className="text-sm font-semibold mb-1">{String(props.title)}</div> : null}
      {props.description ? (
        <div className="text-xs text-white/60 mb-3">{String(props.description)}</div>
      ) : null}
      <div className="space-y-3">{children}</div>
    </div>
  )
}

export function Stack({ element, children }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const direction = props.direction === 'horizontal' ? 'flex-row' : 'flex-col'
  const gap = props.gap === 'sm' ? 'gap-2' : props.gap === 'lg' ? 'gap-5' : 'gap-3'
  return <div className={`flex ${direction} ${gap} ${baseClass} ${custom}`}>{children}</div>
}

export function Grid({ element, children }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const columns = props.columns === 4 ? 'grid-cols-4' : props.columns === 3 ? 'grid-cols-3' : props.columns === 2 ? 'grid-cols-2' : 'grid-cols-1'
  const gap = props.gap === 'sm' ? 'gap-2' : props.gap === 'lg' ? 'gap-5' : 'gap-3'
  return <div className={`grid ${columns} ${gap} ${baseClass} ${custom}`}>{children}</div>
}

export function Divider({ element }: ComponentRenderProps) {
  const custom = getCustomClass(element.props)
  return <hr className={`border-white/10 ${baseClass} ${custom}`} />
}

export function Input({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  return (
    <div className={`${baseClass} ${custom}`}>
      {props.label ? <label className="block text-[11px] text-white/60 mb-1">{String(props.label)}</label> : null}
      <input
        type={String(props.type || 'text')}
        placeholder={String(props.placeholder || '')}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#6633ff]/40"
      />
    </div>
  )
}

export function Textarea({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const rows = typeof props.rows === 'number' ? props.rows : 4
  return (
    <div className={`${baseClass} ${custom}`}>
      {props.label ? <label className="block text-[11px] text-white/60 mb-1">{String(props.label)}</label> : null}
      <textarea
        rows={rows}
        placeholder={String(props.placeholder || '')}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#6633ff]/40"
      />
    </div>
  )
}

export function Select({ element }: ComponentRenderProps) {
  const { props, key } = element
  const custom = getCustomClass(props)
  const options = (props.options as string[]) || []
  const selectedValue = getSelectValue(key)
  const isOpen = getOpenSelect() === key

  return (
    <div className={`relative ${baseClass} ${custom}`}>
      {props.label ? <label className="block text-[11px] text-white/60 mb-1">{String(props.label)}</label> : null}
      <button
        type="button"
        onClick={() => setOpenSelectValue(isOpen ? null : key)}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-left text-white flex items-center justify-between"
      >
        <span className={selectedValue ? 'text-white' : 'text-white/40'}>
          {selectedValue || String(props.placeholder || 'Select...')}
        </span>
        <span className={`text-white/60 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {isOpen && options.length > 0 ? (
        <div className="absolute z-20 mt-2 w-full rounded-xl border border-white/10 bg-[#0a0a0a] overflow-hidden shadow-2xl">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectValueForKey(key, opt)
                setOpenSelectValue(null)
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-white/5 ${selectedValue === opt ? 'bg-white/5' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function Checkbox({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const [checked, setChecked] = useState(Boolean(props.checked))
  return (
    <button
      type="button"
      onClick={() => setChecked((p) => !p)}
      className={`flex items-center gap-2 text-sm text-white ${baseClass} ${custom}`}
    >
      <span
        className={`w-4 h-4 rounded border border-white/20 flex items-center justify-center ${checked ? 'bg-[#6633ff]' : 'bg-transparent'}`}
      >
        {checked ? '✓' : ''}
      </span>
      <span className="text-white/80">{String(props.label || '')}</span>
    </button>
  )
}

export function Radio({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const options = (props.options as string[]) || []
  const [value, setValue] = useState(options[0] || '')
  return (
    <div className={`${baseClass} ${custom}`}>
      {props.label ? <div className="text-[11px] text-white/60 mb-1">{String(props.label)}</div> : null}
      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setValue(opt)}
            className="flex items-center gap-2 text-sm text-white"
          >
            <span
              className={`w-4 h-4 rounded-full border border-white/20 flex items-center justify-center`}
            >
              <span className={`w-2 h-2 rounded-full ${value === opt ? 'bg-[#00d5ff]' : 'bg-transparent'}`} />
            </span>
            <span className="text-white/80">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Switch({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const [checked, setChecked] = useState(Boolean(props.checked))
  return (
    <button
      type="button"
      onClick={() => setChecked((p) => !p)}
      className={`w-full flex items-center justify-between gap-3 text-sm ${baseClass} ${custom}`}
    >
      <span className="text-white/80">{String(props.label || '')}</span>
      <span className={`w-10 h-5 rounded-full border border-white/10 relative ${checked ? 'bg-[#6633ff]' : 'bg-white/10'}`}>
        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${checked ? 'right-0.5' : 'left-0.5'}`} />
      </span>
    </button>
  )
}

export function Button({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const variant = String(props.variant || 'primary')
  const label = String(props.label || 'Button')
  const actionText = String(props.actionText || label)

  const styles =
    variant === 'danger'
      ? 'bg-red-600 hover:bg-red-500'
      : variant === 'secondary'
        ? 'bg-white/10 hover:bg-white/15'
        : 'bg-[#6633ff] hover:bg-[#7744ff]'

  return (
    <button
      type="button"
      onClick={() => (window as unknown as { __jsonRenderAction?: (text: string) => void }).__jsonRenderAction?.(actionText)}
      className={`inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-white transition-colors ${styles} ${baseClass} ${custom}`}
    >
      {label}
    </button>
  )
}

export function Link({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const href = String(props.href || '#')
  const label = String(props.label || href)
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`text-sm text-[#00d5ff] hover:underline ${baseClass} ${custom}`}
    >
      {label}
    </a>
  )
}

export function Heading({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const level = typeof props.level === 'number' ? props.level : 2
  const text = String(props.text || '')
  const className = `font-semibold tracking-tight ${level === 1 ? 'text-2xl' : level === 2 ? 'text-xl' : level === 3 ? 'text-lg' : 'text-base'} ${baseClass} ${custom}`

  if (level === 1) return <h1 className={className}>{text}</h1>
  if (level === 3) return <h3 className={className}>{text}</h3>
  if (level === 4) return <h4 className={className}>{text}</h4>
  return <h2 className={className}>{text}</h2>
}

export function Text({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const variant = String(props.variant || 'body')
  const content = String(props.content || '')
  const cls = variant === 'muted' ? 'text-white/60' : variant === 'caption' ? 'text-xs text-white/60' : 'text-sm text-white/80'
  return <p className={`${cls} ${baseClass} ${custom}`}>{content}</p>
}

export function Image({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const src = String(props.src || '')
  const alt = String(props.alt || '')
  const width = typeof props.width === 'number' ? props.width : undefined
  const height = typeof props.height === 'number' ? props.height : undefined
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`max-w-full rounded-xl border border-white/10 ${baseClass} ${custom}`}
    />
  )
}

export function Avatar({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const size = props.size === 'lg' ? 'w-14 h-14' : props.size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'
  const name = String(props.name || '')
  const initials = useMemo(() => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join(''), [name])
  const src = props.src ? String(props.src) : null
  return (
    <div className={`flex items-center gap-3 ${baseClass} ${custom}`}>
      <div className={`rounded-full overflow-hidden border border-white/10 bg-white/10 ${size} flex items-center justify-center`}>
        {src ? <img src={src} alt={name} className="w-full h-full object-cover" /> : <span className="text-sm font-medium text-white/80">{initials}</span>}
      </div>
      <div className="text-sm text-white/80">{name}</div>
    </div>
  )
}

export function Badge({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const variant = String(props.variant || 'default')
  const text = String(props.text || '')
  const cls =
    variant === 'success'
      ? 'bg-green-500/15 text-green-200 border-green-500/30'
      : variant === 'warning'
        ? 'bg-yellow-500/15 text-yellow-200 border-yellow-500/30'
        : variant === 'danger'
          ? 'bg-red-500/15 text-red-200 border-red-500/30'
          : 'bg-white/10 text-white/80 border-white/10'
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs ${cls} ${baseClass} ${custom}`}>
      {text}
    </span>
  )
}

export function Alert({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const type = String(props.type || 'info')
  const cls =
    type === 'success'
      ? 'border-green-500/30 bg-green-500/10'
      : type === 'warning'
        ? 'border-yellow-500/30 bg-yellow-500/10'
        : type === 'error'
          ? 'border-red-500/30 bg-red-500/10'
          : 'border-blue-500/30 bg-blue-500/10'
  return (
    <div className={`rounded-xl border p-3 ${cls} ${baseClass} ${custom}`}>
      <div className="text-sm font-medium text-white">{String(props.title || '')}</div>
      {props.message ? <div className="text-sm text-white/70 mt-1">{String(props.message)}</div> : null}
    </div>
  )
}

export function Progress({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const max = typeof props.max === 'number' ? props.max : 100
  const value = typeof props.value === 'number' ? props.value : 0
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className={`${baseClass} ${custom}`}>
      {props.label ? <div className="text-xs text-white/60 mb-1">{String(props.label)}</div> : null}
      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden border border-white/10">
        <div className="h-full bg-[#00d5ff]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function Rating({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const max = typeof props.max === 'number' ? props.max : 5
  const value = typeof props.value === 'number' ? props.value : 0
  return (
    <div className={`flex items-center gap-2 ${baseClass} ${custom}`}>
      {props.label ? <span className="text-xs text-white/60">{String(props.label)}</span> : null}
      <div className="flex items-center gap-1">
        {Array.from({ length: max }).map((_, i) => (
          <span key={i} className={i < value ? 'text-yellow-300' : 'text-white/20'}>
            ★
          </span>
        ))}
      </div>
    </div>
  )
}

type GraphPoint = { label: string; value: number }

export function BarGraph({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const data = ((props.data as GraphPoint[]) || []).slice(0, 20)
  const title = props.title ? String(props.title) : null
  const maxValue = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className={`${baseClass} ${custom}`}>
      {title ? <div className="text-sm font-medium text-white mb-2">{title}</div> : null}
      <div className="flex gap-2 items-end">
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full h-20 flex items-end">
              <div
                className="w-full rounded-t bg-[#6633ff]/80"
                style={{ height: `${(d.value / maxValue) * 100}%`, minHeight: 2 }}
              />
            </div>
            <div className="text-[10px] text-white/50 truncate w-full text-center">{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function LineGraph({ element }: ComponentRenderProps) {
  const { props } = element
  const custom = getCustomClass(props)
  const data = ((props.data as GraphPoint[]) || []).slice(0, 50)
  const title = props.title ? String(props.title) : null
  const values = data.map((d) => d.value)
  const min = Math.min(...values, 0)
  const max = Math.max(...values, 1)

  // Simple SVG polyline
  const points = useMemo(() => {
    if (data.length === 0) return ''
    return data
      .map((d, i) => {
        const x = (i / Math.max(1, data.length - 1)) * 100
        const y = 100 - ((d.value - min) / Math.max(1e-6, max - min)) * 100
        return `${x},${y}`
      })
      .join(' ')
  }, [data, min, max])

  return (
    <div className={`${baseClass} ${custom}`}>
      {title ? <div className="text-sm font-medium text-white mb-2">{title}</div> : null}
      <div className="w-full h-24 rounded-xl border border-white/10 bg-black/20 p-2">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polyline fill="none" stroke="rgba(0,213,255,0.9)" strokeWidth="2" points={points} />
        </svg>
      </div>
    </div>
  )
}

export function Fallback({ element }: ComponentRenderProps) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
      Unknown component: <span className="font-mono">{element.type}</span>
    </div>
  )
}

export const jsonRenderRegistry: ComponentRegistry = {
  Alert,
  Avatar,
  Badge,
  BarGraph,
  Button,
  Card,
  Checkbox,
  Divider,
  Grid,
  Heading,
  Image,
  Input,
  LineGraph,
  Link,
  Progress,
  Radio,
  Rating,
  Select,
  Stack,
  Switch,
  Text,
  Textarea,
}

