import { useState, useEffect, useCallback, useRef } from 'react'
import { nanoid } from 'nanoid'
import {
  Save,
  FolderOpen,
  Trash2,
  Copy,
  Download,
  Pencil,
  FileText,
  Clock,
  Loader2,
} from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { FORMATS } from '@/constants/editor'
import type { ProjectData } from '@/services/projectStorage'
import {
  saveProjectToFile,
  loadProjectFromFile,
  saveToGallery,
  loadFromGallery,
  deleteFromGallery,
  updateInGallery,
  generateThumbnail,
} from '@/services/projectStorage'

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000)
  if (seconds < 60) return 'Agora'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}min atrás`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h atrás`
  if (seconds < 172800) return 'Ontem'
  return new Date(dateStr).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
}

export function ProjectGalleryPanel() {
  const { format, background, elements, setFormat, setBackground, loadTemplate } = useEditorStore()

  const [projects, setProjects] = useState<ProjectData[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const renameInputRef = useRef<HTMLInputElement>(null)

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try {
      const data = await loadFromGallery()
      setProjects(data.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()))
    } catch {
      setProjects([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  useEffect(() => {
    if (renamingId && renameInputRef.current) {
      renameInputRef.current.focus()
      renameInputRef.current.select()
    }
  }, [renamingId])

  const handleSaveCurrent = async () => {
    setSaving(true)
    try {
      const thumbnail = await generateThumbnail()
      const now = new Date().toISOString()
      const project: ProjectData = {
        version: 2,
        id: nanoid(),
        name: `Projeto ${projects.length + 1}`,
        format,
        background,
        elements,
        thumbnail,
        createdAt: now,
        updatedAt: now,
        savedAt: now,
      }
      await saveToGallery(project)
      await fetchProjects()
    } finally {
      setSaving(false)
    }
  }

  const handleImport = async () => {
    const data = await loadProjectFromFile()
    if (data) {
      const now = new Date().toISOString()
      const project: ProjectData = {
        ...data,
        version: 2,
        id: data.id || nanoid(),
        name: data.name || 'Projeto Importado',
        thumbnail: data.thumbnail || undefined,
        createdAt: data.createdAt || now,
        updatedAt: now,
        savedAt: now,
      }
      await saveToGallery(project)
      await fetchProjects()
    }
  }

  const handleOpen = (project: ProjectData) => {
    setFormat(project.format)
    setBackground(project.background)
    loadTemplate(project.background, project.elements)
  }

  const handleStartRename = (project: ProjectData) => {
    setRenamingId(project.id)
    setRenameValue(project.name)
  }

  const handleFinishRename = async () => {
    if (renamingId && renameValue.trim()) {
      await updateInGallery(renamingId, {
        name: renameValue.trim(),
        updatedAt: new Date().toISOString(),
      })
      await fetchProjects()
    }
    setRenamingId(null)
    setRenameValue('')
  }

  const handleExport = (project: ProjectData) => {
    saveProjectToFile(project)
  }

  const handleDuplicate = async (project: ProjectData) => {
    const now = new Date().toISOString()
    const copy: ProjectData = {
      ...project,
      id: nanoid(),
      name: `${project.name} (cópia)`,
      createdAt: now,
      updatedAt: now,
      savedAt: now,
    }
    await saveToGallery(copy)
    await fetchProjects()
  }

  const handleDelete = async (id: string) => {
    await deleteFromGallery(id)
    setDeletingId(null)
    await fetchProjects()
  }

  const getFormatLabel = (formatKey: string): string => {
    const f = FORMATS[formatKey as keyof typeof FORMATS]
    return f ? f.label : formatKey
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}>
            Meus Projetos
          </span>
          {!loading && (
            <span style={{
              fontSize: 10,
              fontWeight: 600,
              color: 'var(--accent)',
              background: 'var(--accent-bg)',
              padding: '2px 7px',
              borderRadius: 'var(--radius-full)',
              lineHeight: '16px',
            }}>
              {projects.length}
            </span>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={handleSaveCurrent}
          disabled={saving}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background: 'var(--accent)',
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
            cursor: saving ? 'wait' : 'pointer',
            opacity: saving ? 0.7 : 1,
            transition: 'all var(--transition-fast)',
          }}
        >
          {saving ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={14} />}
          Salvar Atual
        </button>
        <button
          onClick={handleImport}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-secondary)',
            fontSize: 12,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
          }}
        >
          <FolderOpen size={14} />
          Importar .postmaker
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
        }}>
          <Loader2
            size={20}
            style={{
              color: 'var(--text-tertiary)',
              animation: 'spin 1s linear infinite',
            }}
          />
        </div>
      )}

      {/* Empty state */}
      {!loading && projects.length === 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: '40px 16px',
          color: 'var(--text-tertiary)',
        }}>
          <FileText size={36} strokeWidth={1.2} />
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
            Nenhum projeto salvo
          </span>
          <span style={{ fontSize: 11, textAlign: 'center', lineHeight: '16px' }}>
            Comece criando seu primeiro design
          </span>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deletingId && (
        <div style={{
          padding: 12,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--danger)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          <span style={{ fontSize: 12, color: 'var(--text-primary)', fontWeight: 500 }}>
            Excluir este projeto permanentemente?
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => handleDelete(deletingId)}
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: 'var(--danger)',
                color: '#fff',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Excluir
            </button>
            <button
              onClick={() => setDeletingId(null)}
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-primary)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Project grid */}
      {!loading && projects.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
        }}>
          {projects.map((project) => {
            const isHovered = hoveredId === project.id
            const isRenaming = renamingId === project.id

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-primary)',
                  background: 'var(--bg-secondary)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                  boxShadow: isHovered ? '0 4px 16px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.1)',
                  position: 'relative',
                }}
              >
                {/* Thumbnail */}
                <div style={{
                  width: '100%',
                  aspectRatio: '1',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <FileText size={24} style={{ color: 'rgba(255,255,255,0.4)' }} />
                    </div>
                  )}

                  {/* Format badge */}
                  <span style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    fontSize: 9,
                    fontWeight: 600,
                    color: '#fff',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-sm)',
                    letterSpacing: '0.03em',
                  }}>
                    {getFormatLabel(project.format)}
                  </span>

                  {/* Hover overlay with actions */}
                  {isHovered && !isRenaming && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0,0,0,0.65)',
                      backdropFilter: 'blur(2px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4,
                    }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleOpen(project) }}
                        style={{
                          ...overlayBtnStyle,
                          background: 'var(--accent)',
                          color: '#fff',
                          border: 'none',
                        }}
                      >
                        <FolderOpen size={11} />
                        Abrir
                      </button>
                      <div style={{ display: 'flex', gap: 4, width: '80%' }}>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleStartRename(project) }}
                          title="Renomear"
                          style={overlayIconBtnStyle}
                        >
                          <Pencil size={11} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleExport(project) }}
                          title="Exportar"
                          style={overlayIconBtnStyle}
                        >
                          <Download size={11} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDuplicate(project) }}
                          title="Duplicar"
                          style={overlayIconBtnStyle}
                        >
                          <Copy size={11} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setDeletingId(project.id) }}
                          title="Excluir"
                          style={{ ...overlayIconBtnStyle, color: 'var(--danger)' }}
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info bar */}
                <div style={{
                  padding: '8px 8px 7px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}>
                  {isRenaming ? (
                    <input
                      ref={renameInputRef}
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={handleFinishRename}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleFinishRename()
                        if (e.key === 'Escape') { setRenamingId(null); setRenameValue('') }
                      }}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        width: '100%',
                        fontSize: 11,
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        background: 'var(--bg-tertiary)',
                        border: '1px solid var(--accent)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '2px 4px',
                        outline: 'none',
                      }}
                    />
                  ) : (
                    <span style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {project.name}
                    </span>
                  )}
                  <span style={{
                    fontSize: 9,
                    color: 'var(--text-tertiary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 3,
                  }}>
                    <Clock size={9} />
                    {timeAgo(project.updatedAt)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

const overlayBtnStyle: React.CSSProperties = {
  width: '80%',
  padding: '5px 0',
  borderRadius: 'var(--radius-sm)',
  fontSize: 11,
  fontWeight: 600,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  transition: 'all var(--transition-fast)',
}

const overlayIconBtnStyle: React.CSSProperties = {
  flex: 1,
  padding: '5px 0',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)',
  color: '#fff',
  fontSize: 11,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all var(--transition-fast)',
}
