import { useCallback, useEffect, useMemo, useState } from 'react'
import { JSONUIProvider, Renderer, useUIStream } from '@json-render/react'
import { demoRegistry, fallbackComponent, useInteractiveState } from '@/features/json-render/demo'

export function JsonRenderPage() {
  // Initialize interactive state for Select components (matches json-render demo behavior).
  useInteractiveState()

  const apiBase = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:3001'
  const api = useMemo(() => `${apiBase.replace(/\/$/, '')}/api/json-render/generate`, [apiBase])

  const { tree, isStreaming, error, send, clear } = useUIStream({
    api,
    onError: (err) => console.error('json-render generation error:', err),
  })

  const [prompt, setPrompt] = useState('')
  const missingElementKeys = useMemo(() => {
    if (!tree) return []
    const missing = new Set<string>()
    for (const el of Object.values(tree.elements)) {
      for (const childKey of el.children || []) {
        if (!tree.elements[childKey]) missing.add(childKey)
      }
    }
    return Array.from(missing)
  }, [tree])

  // Force a consistent dark theme for the generated UI sandbox.
  // Demo components use tokens like bg-background/text-foreground/border-border/etc.
  const sandboxThemeVars = useMemo(() => {
    return {
      // Tailwind v4 token vars (cascading custom properties)
      ['--color-background' as any]: '#0a0a0a',
      ['--color-foreground' as any]: '#ededed',
      ['--color-border' as any]: 'rgba(255,255,255,0.12)',
      ['--color-card' as any]: '#0f0f0f',
      ['--color-card-foreground' as any]: '#ededed',
      ['--color-muted' as any]: 'rgba(255,255,255,0.06)',
      ['--color-muted-foreground' as any]: 'rgba(255,255,255,0.6)',
      ['--color-ring' as any]: 'rgba(255,255,255,0.25)',
    } as React.CSSProperties
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) return
    await send(prompt)
  }, [prompt, send])

  useEffect(() => {
    ;(window as unknown as { __demoAction?: (text: string) => void }).__demoAction = (text) => {
      alert(text)
    }
    return () => {
      ;(window as unknown as { __demoAction?: (text: string) => void }).__demoAction = undefined
    }
  }, [])

  return (
    <div className="min-h-screen w-full bg-[#030303] text-white">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <div className="text-xs text-white/60 mb-2">json-render</div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Generate UI from a prompt</h1>
          <p className="text-sm text-white/60 mt-2">
            Streams JSONL patches from <span className="font-mono text-white/80">{api}</span> and renders them using a fixed component catalog.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='Try: "Create a contact form with name, email, and message"'
              className="flex-1 rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#6633ff]/40"
            />
            <div className="flex gap-2">
              <button
                onClick={handleGenerate}
                disabled={isStreaming || !prompt.trim()}
                className="rounded-xl px-4 py-3 text-sm font-medium bg-[#6633ff] hover:bg-[#7744ff] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isStreaming ? 'Generating…' : 'Generate'}
              </button>
              <button
                onClick={clear}
                className="rounded-xl px-4 py-3 text-sm font-medium bg-white/10 hover:bg-white/15 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error.message}
            </div>
          ) : null}

          {!error && missingElementKeys.length > 0 ? (
            <div className="mt-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-100">
              Missing element definitions for keys: <span className="font-mono">{missingElementKeys.join(', ')}</span>
              <div className="text-xs text-yellow-100/70 mt-1">
                This usually means the model streamed a parent that references children, but the stream ended before those children were emitted.
              </div>
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-sm font-medium mb-3">Rendered UI</div>
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-4 dark" style={sandboxThemeVars}>
              {tree ? (
                <JSONUIProvider registry={demoRegistry}>
                  <Renderer
                    tree={tree}
                    registry={demoRegistry}
                    loading={isStreaming}
                    fallback={fallbackComponent}
                  />
                </JSONUIProvider>
              ) : (
                <div className="text-sm text-white/50">Enter a prompt to generate UI.</div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-medium">Current JSON tree</div>
              <div className="text-xs text-white/50">{isStreaming ? 'streaming' : 'idle'}</div>
            </div>
            <pre className="text-xs text-white/70 overflow-auto rounded-2xl border border-white/10 bg-[#0a0a0a] p-4 h-[420px]">
              {tree ? JSON.stringify(tree, null, 2) : '// No tree yet'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}

