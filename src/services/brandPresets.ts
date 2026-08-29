import { nanoid } from 'nanoid'
import type { BrandPreset } from '@/types/editor'

const PRESETS_KEY = 'post-maker-brand-presets'
const ACTIVE_KEY = 'post-maker-active-preset-id'

const DEFAULT_PRESET: Omit<BrandPreset, 'id' | 'createdAt' | 'updatedAt'> = {
  name: 'Minha Marca',
  colors: ['#0A84FF', '#5E5CE6', '#FF375F', '#30D158', '#FFD60A', '#FF9500'],
  fonts: ['Inter', 'Poppins', 'Playfair Display'],
  logo: null,
}

function readPresets(): BrandPreset[] {
  try {
    const stored = localStorage.getItem(PRESETS_KEY)
    if (stored) return JSON.parse(stored)
  } catch { /* ignore */ }
  return []
}

function writePresets(presets: BrandPreset[]) {
  localStorage.setItem(PRESETS_KEY, JSON.stringify(presets))
}

export function getPresets(): BrandPreset[] {
  const presets = readPresets()
  if (presets.length === 0) {
    const first = createPreset(DEFAULT_PRESET.name)
    return [first]
  }
  return presets
}

export function getActivePresetId(): string | null {
  return localStorage.getItem(ACTIVE_KEY)
}

export function setActivePresetId(id: string) {
  localStorage.setItem(ACTIVE_KEY, id)
}

export function createPreset(name?: string): BrandPreset {
  const now = new Date().toISOString()
  const preset: BrandPreset = {
    id: nanoid(),
    ...DEFAULT_PRESET,
    name: name || 'Novo Preset',
    createdAt: now,
    updatedAt: now,
  }
  const presets = readPresets()
  presets.push(preset)
  writePresets(presets)
  setActivePresetId(preset.id)
  return preset
}

export function updatePreset(id: string, updates: Partial<Omit<BrandPreset, 'id' | 'createdAt'>>) {
  const presets = readPresets()
  const idx = presets.findIndex((p) => p.id === id)
  if (idx === -1) return null
  presets[idx] = { ...presets[idx], ...updates, updatedAt: new Date().toISOString() }
  writePresets(presets)
  return presets[idx]
}

export function deletePreset(id: string) {
  let presets = readPresets()
  presets = presets.filter((p) => p.id !== id)
  writePresets(presets)
  if (getActivePresetId() === id) {
    if (presets.length > 0) setActivePresetId(presets[0].id)
    else localStorage.removeItem(ACTIVE_KEY)
  }
}

export function duplicatePreset(id: string): BrandPreset | null {
  const presets = readPresets()
  const source = presets.find((p) => p.id === id)
  if (!source) return null
  const now = new Date().toISOString()
  const copy: BrandPreset = {
    ...JSON.parse(JSON.stringify(source)),
    id: nanoid(),
    name: `${source.name} (copia)`,
    createdAt: now,
    updatedAt: now,
  }
  presets.push(copy)
  writePresets(presets)
  return copy
}

export function exportPresetsToJSON(presets: BrandPreset[]) {
  const json = JSON.stringify(presets, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `brand-presets-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function importPresetsFromJSON(): Promise<BrandPreset[] | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) { resolve(null); return }
      const reader = new FileReader()
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target?.result as string)
          const arr = Array.isArray(data) ? data : [data]
          const valid = arr.filter(
            (p: BrandPreset) => p.name && Array.isArray(p.colors) && Array.isArray(p.fonts)
          )
          if (valid.length === 0) { resolve(null); return }
          // Assign new IDs to avoid conflicts
          const now = new Date().toISOString()
          const imported = valid.map((p: BrandPreset) => ({
            ...p,
            id: nanoid(),
            createdAt: now,
            updatedAt: now,
          }))
          const existing = readPresets()
          writePresets([...existing, ...imported])
          resolve(imported)
        } catch {
          resolve(null)
        }
      }
      reader.readAsText(file)
    }
    input.click()
  })
}
