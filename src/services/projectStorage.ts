import { nanoid } from 'nanoid'
import { toPng } from 'html-to-image'
import type { Background, CanvasElement, FormatKey } from '@/types/editor'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

const AUTO_SAVE_KEY = 'post-maker-autosave'
const DB_NAME = 'post-maker-db'
const STORE_NAME = 'projects'
const DB_VERSION = 1

/** Version 1 — legacy format used in .json files and old auto-saves. */
interface ProjectDataV1 {
  version: 1
  format: FormatKey
  background: Background
  elements: CanvasElement[]
  savedAt: string
}

/** Version 2 — current format used in .postmaker files. */
export interface ProjectData {
  version: 2
  id: string
  name: string
  format: FormatKey
  background: Background
  elements: CanvasElement[]
  thumbnail?: string
  createdAt: string
  updatedAt: string
  savedAt: string
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function isV1(data: unknown): data is ProjectDataV1 {
  if (!data || typeof data !== 'object') return false
  const d = data as Record<string, unknown>
  return (
    d.version === 1 &&
    typeof d.format === 'string' &&
    d.background != null &&
    Array.isArray(d.elements)
  )
}

function isV2(data: unknown): data is ProjectData {
  if (!data || typeof data !== 'object') return false
  const d = data as Record<string, unknown>
  return (
    d.version === 2 &&
    typeof d.id === 'string' &&
    typeof d.name === 'string' &&
    typeof d.format === 'string' &&
    d.background != null &&
    Array.isArray(d.elements)
  )
}

function hasRequiredFields(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false
  const d = data as Record<string, unknown>
  return (
    typeof d.format === 'string' &&
    d.background != null &&
    Array.isArray(d.elements)
  )
}

function upgradeV1(v1: ProjectDataV1): ProjectData {
  const now = new Date().toISOString()
  return {
    version: 2,
    id: nanoid(),
    name: 'Projeto importado',
    format: v1.format,
    background: v1.background,
    elements: v1.elements,
    createdAt: v1.savedAt || now,
    updatedAt: now,
    savedAt: v1.savedAt || now,
  }
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9À-ÿ _-]/g, '').trim() || 'projeto'
}

// ---------------------------------------------------------------------------
// IndexedDB wrapper
// ---------------------------------------------------------------------------

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function dbTransaction(
  mode: IDBTransactionMode,
): Promise<{ store: IDBObjectStore; tx: IDBTransaction; db: IDBDatabase }> {
  const db = await openDB()
  const tx = db.transaction(STORE_NAME, mode)
  const store = tx.objectStore(STORE_NAME)
  return { store, tx, db }
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// ---------------------------------------------------------------------------
// File export / import
// ---------------------------------------------------------------------------

export function saveProjectToFile(data: ProjectData): void {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const filename = `${sanitizeFilename(data.name)}-${formatDate(new Date())}.postmaker`

  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function loadProjectFromFile(): Promise<ProjectData | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.postmaker,.json'

    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) {
        resolve(null)
        return
      }

      const reader = new FileReader()
      reader.onload = (ev) => {
        try {
          const raw = JSON.parse(ev.target?.result as string)

          if (isV2(raw)) {
            resolve(raw)
            return
          }

          if (isV1(raw)) {
            resolve(upgradeV1(raw))
            return
          }

          // Attempt to salvage unversioned data that has the required shape
          if (hasRequiredFields(raw)) {
            const asV1: ProjectDataV1 = {
              version: 1,
              format: raw.format,
              background: raw.background,
              elements: raw.elements,
              savedAt: raw.savedAt || new Date().toISOString(),
            }
            resolve(upgradeV1(asV1))
            return
          }

          resolve(null)
        } catch {
          resolve(null)
        }
      }

      reader.onerror = () => resolve(null)
      reader.readAsText(file)
    }

    // Handle cancel (user closes the file picker without selecting)
    input.addEventListener('cancel', () => resolve(null))
    input.click()
  })
}

// ---------------------------------------------------------------------------
// IndexedDB Gallery
// ---------------------------------------------------------------------------

export async function saveToGallery(data: ProjectData): Promise<void> {
  try {
    const { store, db } = await dbTransaction('readwrite')
    await requestToPromise(store.put(structuredClone(data)))
    db.close()
  } catch (err) {
    console.error('[projectStorage] saveToGallery failed:', err)
    throw err
  }
}

export async function loadFromGallery(): Promise<ProjectData[]> {
  try {
    const { store, db } = await dbTransaction('readonly')
    const all = await requestToPromise(store.getAll()) as ProjectData[]
    db.close()
    return all.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
  } catch (err) {
    console.error('[projectStorage] loadFromGallery failed:', err)
    return []
  }
}

export async function getFromGallery(id: string): Promise<ProjectData | null> {
  try {
    const { store, db } = await dbTransaction('readonly')
    const result = await requestToPromise(store.get(id)) as ProjectData | undefined
    db.close()
    return result ?? null
  } catch (err) {
    console.error('[projectStorage] getFromGallery failed:', err)
    return null
  }
}

export async function deleteFromGallery(id: string): Promise<void> {
  try {
    const { store, db } = await dbTransaction('readwrite')
    await requestToPromise(store.delete(id))
    db.close()
  } catch (err) {
    console.error('[projectStorage] deleteFromGallery failed:', err)
    throw err
  }
}

export async function updateInGallery(
  id: string,
  updates: Partial<ProjectData>,
): Promise<void> {
  try {
    const { store, tx, db } = await dbTransaction('readwrite')
    const existing = await requestToPromise(store.get(id)) as ProjectData | undefined

    if (!existing) {
      db.close()
      throw new Error(`Project with id "${id}" not found in gallery`)
    }

    const updated: ProjectData = {
      ...existing,
      ...updates,
      id, // ensure id is never overwritten
      version: 2, // ensure version is never overwritten
      updatedAt: new Date().toISOString(),
    }

    await requestToPromise(store.put(updated))

    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })

    db.close()
  } catch (err) {
    console.error('[projectStorage] updateInGallery failed:', err)
    throw err
  }
}

// ---------------------------------------------------------------------------
// Auto-save (localStorage)
// ---------------------------------------------------------------------------

export function autoSave(data: Omit<ProjectData, 'version' | 'savedAt'>): void {
  try {
    const project: ProjectData = {
      ...data,
      version: 2,
      savedAt: new Date().toISOString(),
    }
    localStorage.setItem(AUTO_SAVE_KEY, JSON.stringify(project))
  } catch (err) {
    console.error('[projectStorage] autoSave failed:', err)
  }
}

export function loadAutoSave(): ProjectData | null {
  try {
    const stored = localStorage.getItem(AUTO_SAVE_KEY)
    if (!stored) return null

    const raw = JSON.parse(stored)

    if (isV2(raw)) return raw

    // Upgrade legacy auto-save
    if (isV1(raw)) return upgradeV1(raw)

    return null
  } catch {
    return null
  }
}

export function clearAutoSave(): void {
  localStorage.removeItem(AUTO_SAVE_KEY)
}

// ---------------------------------------------------------------------------
// Thumbnail generation
// ---------------------------------------------------------------------------

export async function generateThumbnail(): Promise<string> {
  try {
    const canvas = document.getElementById('editor-canvas')
    if (!canvas) return ''

    const dataUrl = await toPng(canvas, { pixelRatio: 0.3 })
    return dataUrl
  } catch (err) {
    console.error('[projectStorage] generateThumbnail failed:', err)
    return ''
  }
}
