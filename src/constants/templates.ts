import type { Template } from '@/types/editor'

export const TEMPLATES: Template[] = [
  // ════════════════════════════════════════
  // MINIMALISTAS
  // ════════════════════════════════════════
  {
    id: 'tpl-min-editorial', name: 'Editorial', thumbnail: '', category: 'minimal', format: 'square',
    background: { type: 'solid', value: '#fafafa' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 15, y: 15, width: 470, height: 470, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#2d2d2d', borderWidth: 1,
      },
      {
        type: 'shape', shape: 'rect', x: 25, y: 25, width: 450, height: 450, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#2d2d2d', borderWidth: 0.5,
      },
      {
        type: 'shape', shape: 'diamond', x: 20, y: 20, width: 16, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 464, y: 20, width: 16, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 20, y: 464, width: 16, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 464, y: 464, width: 16, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'EDITORIAL', x: 45, y: 45, width: 120, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#2d2d2d', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'O Design\nQue Inspira', x: 50, y: 160, width: 400, height: 140, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 48, fontFamily: 'Playfair Display',
        color: '#1a1a1a', bold: true, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 310, width: 100, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Uma nova perspectiva sobre\ncriatividade e estilo', x: 80, y: 330, width: 340,
        height: 60, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 15, fontFamily: 'Inter',
        color: '#555555', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@seuhandle', x: 340, y: 448, width: 120, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-min-zen', name: 'Zen', thumbnail: '', category: 'minimal', format: 'square',
    background: { type: 'solid', value: '#f5f0e8' },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 100, y: 100, width: 300, height: 300, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#c9a96e', borderWidth: 1.5,
      },
      {
        type: 'shape', shape: 'circle', x: 243, y: 90, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 243, y: 396, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 90, y: 243, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 396, y: 243, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'EQUILÍBRIO', x: 150, y: 190, width: 200, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#c9a96e', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'A Arte da\nSimplicidade', x: 120, y: 215, width: 260, height: 90, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 34, fontFamily: 'Playfair Display',
        color: '#3d3528', bold: true, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 220, y: 310, width: 60, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Menos é mais', x: 155, y: 325, width: 190, height: 28, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#7a7060', bold: false,
        italic: true, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@studio', x: 200, y: 455, width: 100, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#b0a590', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-min-swiss', name: 'Swiss Grid', thumbnail: '', category: 'minimal', format: 'portrait',
    background: { type: 'solid', value: '#ffffff' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 160, y: 0, width: 1, height: 625, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#cccccc', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 120, width: 500, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#cccccc', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 480, width: 500, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#cccccc', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 40, width: 30, height: 12, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#ff0000', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '2026', x: 60, y: 38, width: 80, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Design\nSistema\nVisual', x: 175, y: 140, width: 300, height: 280, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 52, fontFamily: 'Inter', color: '#0a0a0a',
        bold: true, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'TIPOGRAFIA', x: 20, y: 140, width: 130, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'LAYOUT', x: 20, y: 165, width: 130, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'GRID', x: 20, y: 190, width: 130, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'O design suíço é reconhecido pela\nclareza e precisão tipográfica.', x: 20,
        y: 500, width: 440, height: 50, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13,
        fontFamily: 'Inter', color: '#555555', bold: false, italic: false, underline: false, align: 'left',
        shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@designstudio', x: 20, y: 580, width: 130, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#aaaaaa', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 160, y: 580, width: 1, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#cccccc', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Edição 01', x: 175, y: 580, width: 80, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#aaaaaa', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-min-asymmetric', name: 'Assimétrico', thumbnail: '', category: 'minimal', format: 'square',
    background: { type: 'solid', value: '#f0f0f0' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 300, y: 0, width: 200, height: 500, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 270, y: 80, width: 20, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 280, y: 400, width: 12, height: 12, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'CONCEITO', x: 40, y: 120, width: 120, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Design', x: 40, y: 160, width: 280, height: 60, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 52, fontFamily: 'Inter', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Moderno', x: 40, y: 220, width: 400, height: 60, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 52, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 300, width: 60, height: 2, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2d2d2d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Composições que desafiam\no convencional', x: 40, y: 320, width: 240, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#777777', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '2026', x: 340, y: 440, width: 120, height: 30, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 320, y: 40, width: 160, height: 1, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-min-mono-type', name: 'Tipográfico', thumbnail: '', category: 'minimal', format: 'portrait',
    background: { type: 'solid', value: '#0a0a0a' },
    elements: [
      {
        type: 'text', text: 'Aa', x: 60, y: 100, width: 380, height: 200, rotation: 0, opacity: 0.04,
        locked: false, visible: true, fontSize: 180, fontFamily: 'Playfair Display', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 440, height: 565, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: 'transparent', borderColor: '#ffffff', borderWidth: 0.5,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 40, width: 420, height: 545, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: 'transparent', borderColor: '#ffffff', borderWidth: 0.5,
      },
      {
        type: 'text', text: 'TIPOGRAFIA', x: 60, y: 70, width: 200, height: 20, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'A Beleza\ndas Letras', x: 60, y: 220, width: 380, height: 160, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 46, fontFamily: 'Playfair Display',
        color: '#ffffff', bold: true, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 400, width: 100, height: 1, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Cada caractere conta\numa história visual', x: 80, y: 420, width: 340, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#888888', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'DESIGN • ARTE • FORMA', x: 80, y: 550, width: 340, height: 18, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#555555',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 242, y: 390, width: 16, height: 16, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // MODERNOS / BOLD
  // ════════════════════════════════════════
  {
    id: 'tpl-mod-split-color', name: 'Divisão Diagonal', thumbnail: '', category: 'modern', format: 'square',
    background: { type: 'solid', value: '#0d0d0d' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: -50, y: -100, width: 700, height: 500, rotation: 15, opacity: 0.9,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 350, y: -50, width: 300, height: 600, rotation: 15, opacity: 1,
        locked: false, visible: true, color: '#0d0d0d', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 400, y: 30, width: 40, height: 40, rotation: 0, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 430, y: 50, width: 20, height: 20, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'triangle', x: 30, y: 420, width: 40, height: 40, rotation: 20, opacity: 0.15,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'DESTAQUE', x: 40, y: 60, width: 150, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Impacto\nVisual', x: 40, y: 150, width: 350, height: 180, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 64, fontFamily: 'Bebas Neue', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 340, width: 80, height: 3, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Composições ousadas que\ncapturam a atenção', x: 40, y: 360, width: 280,
        height: 50, rotation: 0, opacity: 0.8, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#ffffff', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@studio', x: 40, y: 450, width: 100, height: 18, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 460, y: 420, width: 2, height: 50, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mod-magazine', name: 'Magazine Layout', thumbnail: '', category: 'modern', format: 'portrait',
    background: { type: 'solid', value: '#111111' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 0, width: 500, height: 140, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 560, width: 500, height: 65, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 470, y: 140, width: 4, height: 420, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'ISSUE', x: 30, y: 30, width: 80, height: 18, rotation: 0, opacity: 0.7,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '01', x: 30, y: 50, width: 80, height: 70, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 60, fontFamily: 'Bebas Neue', color: '#ffffff', bold: true, italic: false,
        underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'MAGAZINE', x: 140, y: 55, width: 200, height: 40, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 32, fontFamily: 'Oswald', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Tendências\nde Design\n2026', x: 30, y: 170, width: 420, height: 200, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 48, fontFamily: 'Playfair Display',
        color: '#ffffff', bold: true, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.15, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 390, width: 60, height: 2, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Explorando as fronteiras\nda criatividade visual\ne inovação digital', x: 30,
        y: 410, width: 400, height: 80, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 14,
        fontFamily: 'Inter', color: '#999999', bold: false, italic: false, underline: false, align: 'left',
        shadow: false, letterSpacing: 0, lineHeight: 1.6, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'DESIGN • CULTURA • TECH', x: 30, y: 575, width: 300, height: 18, rotation: 0,
        opacity: 0.7, locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'PÁG. 01—48', x: 380, y: 575, width: 100, height: 18, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 108, width: 100, height: 3, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mod-geo-pattern', name: 'Padrão Geométrico', thumbnail: '', category: 'modern', format: 'square',
    background: { type: 'solid', value: '#0a1628' },
    elements: [
      {
        type: 'shape', shape: 'hexagon', x: 20, y: 20, width: 120, height: 120, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: 'transparent', borderColor: '#1e3a5f', borderWidth: 1,
      },
      {
        type: 'shape', shape: 'hexagon', x: 160, y: 60, width: 80, height: 80, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: 'transparent', borderColor: '#1e3a5f', borderWidth: 1,
      },
      {
        type: 'shape', shape: 'hexagon', x: 350, y: -20, width: 160, height: 160, rotation: 0, opacity: 0.25,
        locked: false, visible: true, color: 'transparent', borderColor: '#1e3a5f', borderWidth: 1,
      },
      {
        type: 'shape', shape: 'hexagon', x: 380, y: 350, width: 100, height: 100, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: 'transparent', borderColor: '#1e3a5f', borderWidth: 1,
      },
      {
        type: 'shape', shape: 'hexagon', x: -30, y: 370, width: 140, height: 140, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: 'transparent', borderColor: '#1e3a5f', borderWidth: 1,
      },
      {
        type: 'text', text: 'PADRÃO', x: 40, y: 150, width: 150, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#4a90d9', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Geometria\nAbstrata', x: 40, y: 180, width: 420, height: 150, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 52, fontFamily: 'Montserrat', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 340, width: 80, height: 3, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#4a90d9', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Formas que se conectam\nem composições únicas', x: 40, y: 360, width: 340,
        height: 50, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#7a9ec4', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@geometricstudio', x: 40, y: 455, width: 200, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#4a6a8a', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mod-card-stack', name: 'Cards Empilhados', thumbnail: '', category: 'modern', format: 'square',
    background: { type: 'solid', value: '#e8e8e8' },
    elements: [
      {
        type: 'shape', shape: 'roundedRect', x: 60, y: 100, width: 360, height: 340, rotation: -4,
        opacity: 0.6, locked: false, visible: true, color: '#264653', borderColor: 'transparent',
        borderWidth: 0, cornerRadius: 16,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 70, y: 90, width: 360, height: 340, rotation: -1.5,
        opacity: 0.8, locked: false, visible: true, color: '#2a9d8f', borderColor: 'transparent',
        borderWidth: 0, cornerRadius: 16,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 80, y: 80, width: 360, height: 340, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 16,
      },
      {
        type: 'text', text: 'NOVO', x: 110, y: 110, width: 60, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#e63946', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Design\nCriativo', x: 110, y: 140, width: 300, height: 120, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 42, fontFamily: 'Montserrat', color: '#1a1a1a',
        bold: true, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 110, y: 270, width: 50, height: 3, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Camadas de estilo\ne profundidade visual', x: 110, y: 290, width: 280, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#666666', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'SAIBA MAIS →', x: 110, y: 360, width: 140, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#e63946', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 380, y: 110, width: 30, height: 30, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mod-bauhaus', name: 'Bauhaus', thumbnail: '', category: 'modern', format: 'square',
    background: { type: 'solid', value: '#ffffff' },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 200, y: 30, width: 220, height: 220, rotation: 0, opacity: 0.85,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 250, width: 170, height: 170, rotation: 0, opacity: 0.85,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'triangle', x: 300, y: 300, width: 180, height: 180, rotation: 0, opacity: 0.85,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 120, y: 180, width: 60, height: 60, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: '#0a0a0a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'BAU\nHAUS', x: 40, y: 40, width: 180, height: 140, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 56, fontFamily: 'Bebas Neue', color: '#0a0a0a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 0.95,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'DESIGN', x: 42, y: 180, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#0a0a0a', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 200, width: 100, height: 2, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#0a0a0a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Forma segue\na função', x: 230, y: 260, width: 200, height: 60, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 16, fontFamily: 'Inter', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.3, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '1919—2026', x: 30, y: 455, width: 120, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 485, width: 500, height: 15, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#0a0a0a', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mod-gradient-mesh', name: 'Gradient Mesh', thumbnail: '', category: 'modern', format: 'square',
    background: { type: 'gradient', value: { id: 'gm1', colors: ['#0d9488', '#7c3aed'], label: 'Teal Purple' } },
    elements: [
      {
        type: 'shape', shape: 'circle', x: -40, y: -40, width: 250, height: 250, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: '#7c3aed', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 280, y: 50, width: 200, height: 200, rotation: 0, opacity: 0.25,
        locked: false, visible: true, color: '#0d9488', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 100, y: 300, width: 180, height: 180, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: '#ec4899', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 340, y: 320, width: 160, height: 160, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: '#7c3aed', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 60, y: 120, width: 100, height: 100, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'EXPLORE', x: 120, y: 150, width: 260, height: 20, rotation: 0, opacity: 0.7,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Criatividade\nSem Limites', x: 60, y: 180, width: 380, height: 130, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 44, fontFamily: 'Montserrat', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.15, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 320, width: 100, height: 2, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Descubra novas possibilidades', x: 80, y: 340, width: 340, height: 30,
        rotation: 0, opacity: 0.8, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#ffffff', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@creative', x: 180, y: 440, width: 140, height: 20, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // MARKETING / VENDAS
  // ════════════════════════════════════════
  {
    id: 'tpl-mkt-product-card', name: 'Ficha de Produto', thumbnail: '', category: 'marketing', format: 'portrait',
    background: { type: 'solid', value: '#ffffff' },
    elements: [
      {
        type: 'shape', shape: 'roundedRect', x: 20, y: 20, width: 460, height: 280, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e8e8e8', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 12,
      },
      {
        type: 'shape', shape: 'rect', x: 360, y: 10, width: 90, height: 35, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'NOVO', x: 368, y: 17, width: 74, height: 22, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Produto Premium', x: 30, y: 325, width: 440, height: 40, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 28, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Descrição breve do produto com\ndetalhes de qualidade e design', x: 30, y: 375,
        width: 400, height: 45, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13,
        fontFamily: 'Inter', color: '#777777', bold: false, italic: false, underline: false, align: 'left',
        shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'R$ 299,90', x: 30, y: 440, width: 200, height: 35, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 28, fontFamily: 'Montserrat', color: '#e63946', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'R$ 449,90', x: 240, y: 447, width: 100, height: 22, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#aaaaaa', bold: false,
        italic: false, underline: true, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 30, y: 510, width: 440, height: 55, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 10,
      },
      {
        type: 'text', text: 'COMPRAR AGORA', x: 30, y: 523, width: 440, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 16, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 490, width: 440, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#eeeeee', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Frete grátis para todo Brasil', x: 140, y: 575, width: 240, height: 18,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter',
        color: '#999999', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 225, y: 160, width: 50, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#cccccc', borderWidth: 1,
      },
    ],
  },
  {
    id: 'tpl-mkt-testimonial-pro', name: 'Depoimento Pro', thumbnail: '', category: 'marketing', format: 'square',
    background: { type: 'solid', value: '#141414' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 20, y: 20, width: 30, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 20, width: 2, height: 30, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 450, y: 450, width: 30, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 478, y: 420, width: 2, height: 30, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '“', x: 30, y: 30, width: 120, height: 140, rotation: 0, opacity: 0.12,
        locked: false, visible: true, fontSize: 140, fontFamily: 'Playfair Display', color: '#e63946',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text',
        text: '"Este produto transformou\ncompletamente a forma como\neu trabalho no dia a dia."', x: 50,
        y: 120, width: 400, height: 130, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 22,
        fontFamily: 'Playfair Display', color: '#ffffff', bold: false, italic: true, underline: false,
        align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent',
        strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 210, y: 270, width: 80, height: 2, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 160, y: 310, width: 55, height: 55, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Maria Silva', x: 230, y: 315, width: 180, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'CEO, Empresa ABC', x: 230, y: 342, width: 180, height: 20, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#888888',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 155, y: 400, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 185, y: 400, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 215, y: 400, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 245, y: 400, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 275, y: 400, width: 14, height: 14, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mkt-comparison', name: 'Comparativo', thumbnail: '', category: 'marketing', format: 'portrait',
    background: { type: 'solid', value: '#fafafa' },
    elements: [
      {
        type: 'text', text: 'TRANSFORMAÇÃO', x: 100, y: 25, width: 300, height: 25, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 250, y: 70, width: 2, height: 490, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#dddddd', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 70, width: 220, height: 45, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'ANTES', x: 20, y: 78, width: 220, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Bebas Neue', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 260, y: 70, width: 220, height: 45, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2a9d8f', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'DEPOIS', x: 260, y: 78, width: 220, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Bebas Neue', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 30, y: 130, width: 210, height: 200, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e8e8e8', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 8,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 265, y: 130, width: 210, height: 200, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e8e8e8', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 8,
      },
      {
        type: 'text', text: 'Resultado antigo sem\notimização aplicada', x: 35, y: 350, width: 200, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter',
        color: '#888888', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Resultado novo com\ntodas as melhorias', x: 270, y: 350, width: 200, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter',
        color: '#555555', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 560, width: 460, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#dddddd', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Veja a diferença que fazemos', x: 80, y: 575, width: 340, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Montserrat', color: '#1a1a1a',
        bold: true, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@seuhandle', x: 180, y: 600, width: 140, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#aaaaaa', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mkt-pricing', name: 'Tabela de Preços', thumbnail: '', category: 'marketing', format: 'portrait',
    background: { type: 'solid', value: '#0f172a' },
    elements: [
      {
        type: 'shape', shape: 'roundedRect', x: 40, y: 30, width: 420, height: 560, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#334155', borderWidth: 1,
        cornerRadius: 16,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 30, width: 420, height: 80, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 340, y: 10, width: 100, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'POPULAR', x: 348, y: 14, width: 84, height: 22, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'PLANO PRO', x: 60, y: 50, width: 380, height: 40, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 24, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'R$', x: 140, y: 145, width: 40, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Inter', color: '#94a3b8', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '97', x: 180, y: 125, width: 120, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 64, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '/mês', x: 300, y: 155, width: 60, height: 22, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#94a3b8', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 80, y: 210, width: 340, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#334155', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Acesso ilimitado', x: 80, y: 230, width: 340, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e2e8f0', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Suporte prioritário', x: 80, y: 262, width: 340, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e2e8f0',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Templates exclusivos', x: 80, y: 294, width: 340, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e2e8f0',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Exportação HD', x: 80, y: 326, width: 340, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e2e8f0', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Sem marca d\'água', x: 80, y: 358, width: 340, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e2e8f0',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 80, y: 420, width: 340, height: 55, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 10,
      },
      {
        type: 'text', text: 'COMEÇAR AGORA', x: 80, y: 433, width: 340, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 16, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Cancele quando quiser', x: 150, y: 495, width: 200, height: 18, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#64748b',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-mkt-sale-banner', name: 'Banner de Venda', thumbnail: '', category: 'promo', format: 'square',
    background: { type: 'gradient', value: { id: 'rs1', colors: ['#e63946', '#c1121f'], label: 'Red Sale' } },
    elements: [
      {
        type: 'text', text: '%', x: 150, y: 50, width: 300, height: 200, rotation: 0, opacity: 0.08,
        locked: false, visible: true, fontSize: 180, fontFamily: 'Bebas Neue', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 140, y: 30, width: 220, height: 40, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 20,
      },
      {
        type: 'text', text: 'SOMENTE HOJE', x: 150, y: 37, width: 200, height: 26, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '50', x: 100, y: 100, width: 300, height: 200, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 140, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '% OFF', x: 300, y: 180, width: 120, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 36, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'EM TODOS OS PRODUTOS', x: 80, y: 290, width: 340, height: 24, rotation: 0,
        opacity: 0.9, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 150, y: 330, width: 200, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Use o código:', x: 150, y: 350, width: 200, height: 20, rotation: 0, opacity: 0.7,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 140, y: 375, width: 220, height: 45, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 8,
      },
      {
        type: 'text', text: 'PROMO50', x: 140, y: 383, width: 220, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#c1121f', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'www.sualoja.com', x: 150, y: 450, width: 200, height: 20, rotation: 0,
        opacity: 0.6, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // EDUCACIONAL
  // ════════════════════════════════════════
  {
    id: 'tpl-edu-carousel-cover', name: 'Capa Carrossel', thumbnail: '', category: 'educacional', format: 'square',
    background: { type: 'gradient', value: { id: 'ig1', colors: ['#4338ca', '#6366f1'], label: 'Indigo' } },
    elements: [
      {
        type: 'text', text: '01', x: 300, y: 30, width: 200, height: 180, rotation: 0, opacity: 0.07,
        locked: false, visible: true, fontSize: 150, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 380, y: 380, width: 100, height: 100, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: -20, y: -20, width: 80, height: 80, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'CARROSSEL', x: 40, y: 40, width: 150, height: 18, rotation: 0, opacity: 0.6,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 65, width: 40, height: 3, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '10 Dicas de\nDesign Para\nRedes Sociais', x: 40, y: 130, width: 420, height: 200,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 40, fontFamily: 'Montserrat',
        color: '#ffffff', bold: true, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.15, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Aprenda as melhores práticas\npara criar conteúdo visual', x: 40, y: 340,
        width: 350, height: 50, rotation: 0, opacity: 0.7, locked: false, visible: true, fontSize: 14,
        fontFamily: 'Inter', color: '#ffffff', bold: false, italic: false, underline: false, align: 'left',
        shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 420, width: 420, height: 2, rotation: 0, opacity: 0.15,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Deslize para ver →', x: 40, y: 440, width: 200, height: 22, rotation: 0,
        opacity: 0.5, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@designtips', x: 340, y: 440, width: 120, height: 22, rotation: 0, opacity: 0.4,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-edu-infographic', name: 'Infográfico', thumbnail: '', category: 'educacional', format: 'portrait',
    background: { type: 'solid', value: '#ffffff' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 0, width: 500, height: 70, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'COMO FUNCIONA', x: 30, y: 22, width: 440, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 20, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 68, y: 120, width: 2, height: 380, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e0e0e0', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 45, y: 110, width: 50, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '1', x: 57, y: 119, width: 26, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#ffffff', bold: true, italic: false,
        underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Planejamento', x: 110, y: 112, width: 350, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Defina seus objetivos\ne público-alvo', x: 110, y: 140, width: 350, height: 38,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter',
        color: '#777777', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 45, y: 240, width: 50, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2a9d8f', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '2', x: 57, y: 249, width: 26, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#ffffff', bold: true, italic: false,
        underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Execução', x: 110, y: 242, width: 350, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Implemente a estratégia\ncom foco em resultados', x: 110, y: 270, width: 350,
        height: 38, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter',
        color: '#777777', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 45, y: 370, width: 50, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '3', x: 57, y: 379, width: 26, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true, italic: false,
        underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Resultados', x: 110, y: 372, width: 350, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Analise métricas e\notimize o processo', x: 110, y: 400, width: 350, height: 38,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter',
        color: '#777777', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 555, width: 500, height: 70, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '@seuhandle', x: 150, y: 575, width: 200, height: 20, rotation: 0, opacity: 0.7,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-edu-step-by-step', name: 'Passo a Passo', thumbnail: '', category: 'educacional', format: 'portrait',
    background: { type: 'solid', value: '#1a1a2e' },
    elements: [
      {
        type: 'text', text: 'COMO FAZER', x: 30, y: 30, width: 440, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 68, width: 60, height: 3, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 68, y: 110, width: 2, height: 430, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#333355', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '01', x: 30, y: 110, width: 35, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Bebas Neue', color: '#e63946', bold: false, italic: false,
        underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Pesquise referências\nvisuais e tendências', x: 90, y: 112, width: 370,
        height: 40, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#cccccc', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '02', x: 30, y: 220, width: 35, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Bebas Neue', color: '#e9c46a', bold: false, italic: false,
        underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Monte a composição\ncom hierarquia clara', x: 90, y: 222, width: 370, height: 40,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#cccccc', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '03', x: 30, y: 330, width: 35, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Bebas Neue', color: '#2a9d8f', bold: false, italic: false,
        underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Aplique cores e\ntipografia adequadas', x: 90, y: 332, width: 370, height: 40,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#cccccc', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '04', x: 30, y: 440, width: 35, height: 30, rotation: 0, opacity: 1, locked: false,
        visible: true, fontSize: 22, fontFamily: 'Bebas Neue', color: '#6366f1', bold: false, italic: false,
        underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Revise e exporte\nem alta qualidade', x: 90, y: 442, width: 370, height: 40,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter',
        color: '#cccccc', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 560, width: 440, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#333355', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Salve para consultar depois', x: 100, y: 575, width: 300, height: 20, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#666688',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-edu-data-highlight', name: 'Destaque de Dados', thumbnail: '', category: 'educacional', format: 'square',
    background: { type: 'gradient', value: { id: 'td1', colors: ['#0d9488', '#115e59'], label: 'Teal Data' } },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 130, y: 100, width: 240, height: 240, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 160, y: 130, width: 180, height: 180, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 20, width: 60, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 20, y: 20, width: 2, height: 60, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'DADOS 2026', x: 40, y: 60, width: 150, height: 18, rotation: 0, opacity: 0.6,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Empresas que investem em\ndesign crescem mais', x: 60, y: 120, width: 380,
        height: 50, rotation: 0, opacity: 0.7, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#ffffff', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '87%', x: 100, y: 185, width: 300, height: 100, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 86, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'de aumento na conversão', x: 100, y: 290, width: 300, height: 28, rotation: 0,
        opacity: 0.8, locked: false, visible: true, fontSize: 16, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 340, width: 100, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Fonte: Design Report 2026', x: 120, y: 360, width: 260, height: 18, rotation: 0,
        opacity: 0.4, locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@datadesign', x: 180, y: 455, width: 140, height: 18, rotation: 0, opacity: 0.4,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // STORIES
  // ════════════════════════════════════════
  {
    id: 'tpl-story-poll', name: 'Enquete', thumbnail: '', category: 'stories', format: 'story',
    background: { type: 'gradient', value: { id: 'pp1', colors: ['#7c3aed', '#a855f7'], label: 'Purple Poll' } },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 20, y: 20, width: 30, height: 30, rotation: 0, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 440, y: 60, width: 20, height: 20, rotation: 0, opacity: 0.08,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 60, y: 780, width: 25, height: 25, rotation: 0, opacity: 0.08,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 400, y: 750, width: 15, height: 15, rotation: 0, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'ENQUETE', x: 150, y: 120, width: 200, height: 24, rotation: 0, opacity: 0.6,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Qual estilo\nvocê prefere?', x: 40, y: 200, width: 420, height: 150, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 42, fontFamily: 'Montserrat', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 60, y: 420, width: 380, height: 70, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 16,
      },
      {
        type: 'text', text: 'Minimalista', x: 60, y: 440, width: 380, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 20, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 60, y: 520, width: 380, height: 70, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 16,
      },
      {
        type: 'text', text: 'Moderno Bold', x: 60, y: 540, width: 380, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 20, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 670, width: 100, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Toque para votar', x: 150, y: 690, width: 200, height: 20, rotation: 0,
        opacity: 0.5, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-story-announcement', name: 'Anúncio Story', thumbnail: '', category: 'stories', format: 'story',
    background: { type: 'solid', value: '#0a0a0a' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 320, width: 500, height: 200, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: -20, y: 310, width: 540, height: 10, rotation: 1, opacity: 0.5,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: -20, y: 520, width: 540, height: 10, rotation: -1, opacity: 0.5,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 420, y: 100, width: 50, height: 50, rotation: 45, opacity: 0.15,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 700, width: 40, height: 40, rotation: 30, opacity: 0.1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'NOVIDADE', x: 150, y: 250, width: 200, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#e63946', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'GRANDE\nLANÇAMENTO', x: 30, y: 350, width: 440, height: 140, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 48, fontFamily: 'Bebas Neue', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Algo incrível está\nchegando para você', x: 80, y: 560, width: 340, height: 60,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 16, fontFamily: 'Inter',
        color: '#888888', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'EM BREVE', x: 170, y: 680, width: 160, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#e63946', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 40, width: 30, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 40, width: 2, height: 30, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 430, y: 830, width: 30, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 458, y: 800, width: 2, height: 30, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-story-behind-scenes', name: 'Bastidores', thumbnail: '', category: 'stories', format: 'story',
    background: { type: 'gradient', value: { id: 'wo1', colors: ['#f97316', '#ea580c'], label: 'Warm Orange' } },
    elements: [
      {
        type: 'shape', shape: 'circle', x: -40, y: -40, width: 200, height: 200, rotation: 0, opacity: 0.08,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 350, y: 650, width: 180, height: 180, rotation: 0, opacity: 0.06,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'BASTIDORES', x: 130, y: 60, width: 240, height: 24, rotation: 0, opacity: 0.8,
        locked: false, visible: true, fontSize: 13, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 180, y: 92, width: 140, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 40, y: 140, width: 420, height: 350, rotation: 0,
        opacity: 0.15, locked: false, visible: true, color: '#ffffff', borderColor: 'transparent',
        borderWidth: 0, cornerRadius: 16,
      },
      {
        type: 'text', text: 'Área da\nImagem', x: 150, y: 270, width: 200, height: 60, rotation: 0,
        opacity: 0.4, locked: false, visible: true, fontSize: 18, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Por trás\nda criação', x: 40, y: 530, width: 420, height: 130, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 40, fontFamily: 'Montserrat', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text',
        text: 'Mostrando o processo criativo\ne os detalhes que fazem\na diferença no resultado final', x: 60,
        y: 680, width: 380, height: 70, rotation: 0, opacity: 0.8, locked: false, visible: true, fontSize: 14,
        fontFamily: 'Inter', color: '#ffffff', bold: false, italic: false, underline: false, align: 'center',
        shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 780, width: 100, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '@seustudio', x: 175, y: 800, width: 150, height: 20, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-story-countdown-pro', name: 'Contagem Regressiva', thumbnail: '', category: 'stories', format: 'story',
    background: { type: 'solid', value: '#0f0f0f' },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 125, y: 200, width: 250, height: 250, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#00ff88', borderWidth: 2,
      },
      {
        type: 'shape', shape: 'circle', x: 145, y: 220, width: 210, height: 210, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: 'transparent', borderColor: '#00ff88', borderWidth: 1,
      },
      {
        type: 'text', text: '07', x: 150, y: 260, width: 200, height: 130, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 110, fontFamily: 'Montserrat', color: '#00ff88', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'DIAS', x: 180, y: 395, width: 140, height: 30, rotation: 0, opacity: 0.7,
        locked: false, visible: true, fontSize: 20, fontFamily: 'Inter', color: '#00ff88', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 8, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'CONTAGEM REGRESSIVA', x: 90, y: 130, width: 320, height: 22, rotation: 0,
        opacity: 0.5, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 5,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Grande Evento', x: 100, y: 500, width: 300, height: 40, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 30, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '15 de Março, 2026\n20h • Online', x: 120, y: 560, width: 260, height: 50,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter',
        color: '#888888', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 40, height: 2, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#00ff88', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 2, height: 40, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#00ff88', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 430, y: 830, width: 40, height: 2, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#00ff88', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 468, y: 790, width: 2, height: 40, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#00ff88', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'ATIVE O LEMBRETE', x: 150, y: 700, width: 200, height: 22, rotation: 0,
        opacity: 0.6, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#00ff88',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // BRANDING
  // ════════════════════════════════════════
  {
    id: 'tpl-brand-identity', name: 'Identidade Visual', thumbnail: '', category: 'branding', format: 'square',
    background: { type: 'solid', value: '#0a0a0a' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 25, y: 25, width: 450, height: 450, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#c9a96e', borderWidth: 0.5,
      },
      {
        type: 'shape', shape: 'rect', x: 35, y: 35, width: 430, height: 430, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: 'transparent', borderColor: '#c9a96e', borderWidth: 0.5,
      },
      {
        type: 'shape', shape: 'circle', x: 200, y: 120, width: 100, height: 100, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#c9a96e', borderWidth: 1.5,
      },
      {
        type: 'text', text: 'LOGO', x: 215, y: 150, width: 70, height: 30, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 16, fontFamily: 'Inter', color: '#c9a96e', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'STUDIO\nCRIATIVO', x: 100, y: 260, width: 300, height: 100, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 40, fontFamily: 'Playfair Display',
        color: '#c9a96e', bold: true, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.15, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 240, y: 370, width: 20, height: 20, rotation: 0, opacity: 0.6,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Design • Branding • Strategy', x: 100, y: 400, width: 300, height: 22,
        rotation: 0, opacity: 0.5, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter',
        color: '#c9a96e', bold: false, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 2, lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 180, y: 370, width: 40, height: 1, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 280, y: 370, width: 40, height: 1, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'EST. 2020', x: 190, y: 440, width: 120, height: 18, rotation: 0, opacity: 0.4,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#c9a96e', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-brand-palette', name: 'Paleta de Marca', thumbnail: '', category: 'branding', format: 'portrait',
    background: { type: 'solid', value: '#fafafa' },
    elements: [
      {
        type: 'text', text: 'PALETA DE CORES', x: 30, y: 30, width: 440, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 20, fontFamily: 'Montserrat', color: '#1a1a1a', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Identidade Visual — 2026', x: 30, y: 65, width: 300, height: 20, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#999999',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 110, width: 440, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#264653', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '#264653', x: 40, y: 190, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#555555', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 210, width: 440, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2a9d8f', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '#2A9D8F', x: 40, y: 290, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#555555', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 310, width: 440, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e9c46a', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '#E9C46A', x: 40, y: 390, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#555555', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 410, width: 440, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#f4a261', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '#F4A261', x: 40, y: 490, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#555555', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 510, width: 440, height: 75, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '#E63946', x: 40, y: 590, width: 100, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#555555', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-brand-social-header', name: 'Header Social', thumbnail: '', category: 'branding', format: 'landscape',
    background: { type: 'gradient', value: { id: 'ds1', colors: ['#1e293b', '#334155'], label: 'Dark Slate' } },
    elements: [
      {
        type: 'shape', shape: 'circle', x: 30, y: 60, width: 80, height: 80, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#94a3b8', borderWidth: 1,
      },
      {
        type: 'text', text: 'LOGO', x: 45, y: 85, width: 50, height: 22, rotation: 0, opacity: 0.6,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#94a3b8', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'STUDIO CRIATIVO', x: 140, y: 70, width: 220, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 22, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Design • Branding • Digital', x: 140, y: 105, width: 220, height: 20, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#94a3b8',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 1,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 260, width: 500, height: 4, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 420, y: 30, width: 50, height: 50, rotation: 45, opacity: 0.15,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 450, y: 60, width: 30, height: 30, rotation: 45, opacity: 0.08,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 255, width: 500, height: 5, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'www.seusite.com', x: 340, y: 230, width: 140, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#64748b', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // EVENTOS
  // ════════════════════════════════════════
  {
    id: 'tpl-evt-conference', name: 'Conferência', thumbnail: '', category: 'events', format: 'portrait',
    background: { type: 'solid', value: '#0f172a' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 0, width: 500, height: 8, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#6366f1', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'CONFERÊNCIA 2026', x: 30, y: 30, width: 440, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#6366f1', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Design &\nInovação\nDigital', x: 30, y: 70, width: 440, height: 170, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 46, fontFamily: 'Montserrat', color: '#ffffff',
        bold: true, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.1, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 260, width: 80, height: 3, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#6366f1', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'PALESTRANTE', x: 30, y: 290, width: 150, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#94a3b8', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 30, y: 320, width: 65, height: 65, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#334155', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Ana Costa', x: 110, y: 325, width: 200, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 18, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Head de Design, TechCo', x: 110, y: 352, width: 250, height: 20, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#94a3b8',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 420, width: 440, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#334155', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '22 MAR 2026 • 19H', x: 30, y: 440, width: 250, height: 22, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'São Paulo, SP', x: 30, y: 468, width: 200, height: 20, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#94a3b8', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 30, y: 530, width: 440, height: 55, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#6366f1', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 10,
      },
      {
        type: 'text', text: 'GARANTA SUA VAGA', x: 30, y: 543, width: 440, height: 30, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 15, fontFamily: 'Inter', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-evt-party', name: 'Festa/Celebração', thumbnail: '', category: 'events', format: 'square',
    background: { type: 'gradient', value: { id: 'pt1', colors: ['#ec4899', '#8b5cf6'], label: 'Party' } },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 50, y: 30, width: 20, height: 20, rotation: 30, opacity: 0.15,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 400, y: 60, width: 15, height: 15, rotation: 0, opacity: 0.12,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'triangle', x: 120, y: 60, width: 18, height: 18, rotation: 15, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 350, y: 400, width: 25, height: 25, rotation: 45, opacity: 0.12,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 80, y: 420, width: 12, height: 12, rotation: 0, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'triangle', x: 430, y: 250, width: 20, height: 20, rotation: -20, opacity: 0.12,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 350, width: 15, height: 15, rotation: 60, opacity: 0.08,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'CELEBRATE', x: 100, y: 100, width: 300, height: 24, rotation: 0, opacity: 0.6,
        locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 6, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Festa de\nVerão', x: 50, y: 150, width: 400, height: 140, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 56, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.05,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 180, y: 310, width: 140, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '25 DE MARÇO • 22H', x: 100, y: 330, width: 300, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Club Sunset — Praia Grande', x: 80, y: 365, width: 340, height: 22, rotation: 0,
        opacity: 0.7, locked: false, visible: true, fontSize: 13, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@festadoverao', x: 170, y: 440, width: 160, height: 18, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-evt-webinar', name: 'Webinar', thumbnail: '', category: 'events', format: 'portrait',
    background: { type: 'solid', value: '#134e4a' },
    elements: [
      {
        type: 'shape', shape: 'roundedRect', x: 130, y: 25, width: 240, height: 35, rotation: 0, opacity: 0.2,
        locked: false, visible: true, color: '#2dd4bf', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 18,
      },
      {
        type: 'text', text: 'WEBINAR GRATUITO', x: 140, y: 30, width: 220, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#2dd4bf', bold: true,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Estratégias\nde Design\nPara 2026', x: 30, y: 90, width: 440, height: 180,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 40, fontFamily: 'Montserrat',
        color: '#ffffff', bold: true, italic: false, underline: false, align: 'center', shadow: false,
        letterSpacing: 0, lineHeight: 1.15, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 200, y: 285, width: 100, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#2dd4bf', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'PALESTRANTE', x: 30, y: 310, width: 440, height: 16, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#5eead4', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 3, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 190, y: 340, width: 70, height: 70, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#0d3d38', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'João Mendes', x: 270, y: 350, width: 200, height: 24, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 16, fontFamily: 'Montserrat', color: '#ffffff', bold: true,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Designer Sênior\n10+ anos de experiência', x: 270, y: 378, width: 200, height: 36,
        rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 11, fontFamily: 'Inter',
        color: '#94a3b8', bold: false, italic: false, underline: false, align: 'left', shadow: false,
        letterSpacing: 0, lineHeight: 1.4, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 450, width: 440, height: 1, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#1a5c56', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '18 DE MARÇO • 19H', x: 30, y: 470, width: 440, height: 22, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'Plataforma Zoom', x: 30, y: 498, width: 440, height: 20, rotation: 0,
        opacity: 0.6, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#5eead4',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'roundedRect', x: 60, y: 540, width: 380, height: 55, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#2dd4bf', borderColor: 'transparent', borderWidth: 0,
        cornerRadius: 10,
      },
      {
        type: 'text', text: 'INSCREVA-SE AGORA', x: 60, y: 553, width: 380, height: 30, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 15, fontFamily: 'Inter', color: '#134e4a',
        bold: true, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 2, height: 30, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#2dd4bf', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 30, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#2dd4bf', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  // ════════════════════════════════════════
  // QUOTES / CITAÇÕES
  // ════════════════════════════════════════
  {
    id: 'tpl-quote-editorial', name: 'Citação Editorial', thumbnail: '', category: 'quotes', format: 'square',
    background: { type: 'solid', value: '#fdf8ef' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 30, y: 30, width: 440, height: 440, rotation: 0, opacity: 1,
        locked: false, visible: true, color: 'transparent', borderColor: '#d4c5a9', borderWidth: 0.5,
      },
      {
        type: 'shape', shape: 'circle', x: 25, y: 25, width: 14, height: 14, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#d4c5a9', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 461, y: 25, width: 14, height: 14, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#d4c5a9', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 25, y: 461, width: 14, height: 14, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#d4c5a9', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'circle', x: 461, y: 461, width: 14, height: 14, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#d4c5a9', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '“', x: 40, y: 40, width: 100, height: 120, rotation: 0, opacity: 0.06,
        locked: false, visible: true, fontSize: 120, fontFamily: 'Playfair Display', color: '#c9a96e',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '"A simplicidade é a\nsofisticação suprema\ndo design moderno."', x: 60, y: 140,
        width: 380, height: 160, rotation: 0, opacity: 1, locked: false, visible: true, fontSize: 28,
        fontFamily: 'Playfair Display', color: '#3d3528', bold: false, italic: true, underline: false,
        align: 'center', shadow: false, letterSpacing: 0, lineHeight: 1.5, strokeColor: 'transparent',
        strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 210, y: 320, width: 80, height: 2, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '— Leonardo da Vinci', x: 120, y: 345, width: 260, height: 24, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#8a7d6b',
        bold: false, italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'diamond', x: 243, y: 400, width: 14, height: 14, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#c9a96e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '@editorial', x: 190, y: 440, width: 120, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#b0a590', bold: false,
        italic: false, underline: false, align: 'center', shadow: false, letterSpacing: 2, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-quote-bold-block', name: 'Frase Bold', thumbnail: '', category: 'quotes', format: 'square',
    background: { type: 'solid', value: '#ff3d00' },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 400, width: 500, height: 100, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#cc3100', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 0, y: 395, width: 500, height: 5, rotation: 0, opacity: 0.1,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'INSPIRAÇÃO', x: 40, y: 40, width: 200, height: 20, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 5, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 40, y: 68, width: 40, height: 3, rotation: 0, opacity: 0.5,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'Faça hoje o que\nos outros não\nquerem, viva\namanhã como\nos outros não\npodem.',
        x: 40, y: 100, width: 420, height: 270, rotation: 0, opacity: 1, locked: false, visible: true,
        fontSize: 36, fontFamily: 'Montserrat', color: '#ffffff', bold: true, italic: false, underline: false,
        align: 'left', shadow: false, letterSpacing: 0, lineHeight: 1.2, strokeColor: 'transparent',
        strokeWidth: 0,
      },
      {
        type: 'text', text: '— Autor Desconhecido', x: 40, y: 420, width: 300, height: 24, rotation: 0,
        opacity: 0.7, locked: false, visible: true, fontSize: 14, fontFamily: 'Inter', color: '#ffffff',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@motivacao', x: 350, y: 460, width: 120, height: 18, rotation: 0, opacity: 0.4,
        locked: false, visible: true, fontSize: 11, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 460, y: 40, width: 3, height: 60, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
    ],
  },
  {
    id: 'tpl-quote-gradient-split', name: 'Citação Moderna', thumbnail: '', category: 'quotes', format: 'square',
    background: { type: 'gradient', value: { id: 'wl1', colors: ['#e8e0d0', '#f5f0e8'], label: 'Warm Light' } },
    elements: [
      {
        type: 'shape', shape: 'rect', x: 0, y: 0, width: 250, height: 500, rotation: 0, opacity: 1,
        locked: false, visible: true, color: '#1a1a2e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 245, y: 0, width: 10, height: 500, rotation: 0, opacity: 0.6,
        locked: false, visible: true, color: '#e63946', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: 'PENSAMENTO', x: 30, y: 40, width: 200, height: 16, rotation: 0, opacity: 0.5,
        locked: false, visible: true, fontSize: 9, fontFamily: 'Inter', color: '#ffffff', bold: false,
        italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 4, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '"Criar é', x: 30, y: 160, width: 210, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 32, fontFamily: 'Playfair Display', color: '#ffffff',
        bold: false, italic: true, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'dar forma', x: 265, y: 160, width: 220, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 32, fontFamily: 'Playfair Display', color: '#1a1a2e',
        bold: false, italic: true, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'ao que ainda', x: 30, y: 215, width: 210, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 32, fontFamily: 'Playfair Display', color: '#ffffff',
        bold: false, italic: true, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: 'não existe."', x: 265, y: 215, width: 220, height: 50, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 32, fontFamily: 'Playfair Display', color: '#1a1a2e',
        bold: false, italic: true, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 30, y: 310, width: 60, height: 2, rotation: 0, opacity: 0.4,
        locked: false, visible: true, color: '#ffffff', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'shape', shape: 'rect', x: 265, y: 310, width: 60, height: 2, rotation: 0, opacity: 0.3,
        locked: false, visible: true, color: '#1a1a2e', borderColor: 'transparent', borderWidth: 0,
      },
      {
        type: 'text', text: '— Designer Anônimo', x: 30, y: 330, width: 200, height: 22, rotation: 0,
        opacity: 1, locked: false, visible: true, fontSize: 12, fontFamily: 'Inter', color: '#999999',
        bold: false, italic: false, underline: false, align: 'left', shadow: false, letterSpacing: 0,
        lineHeight: 1.2, strokeColor: 'transparent', strokeWidth: 0,
      },
      {
        type: 'text', text: '@citacoes', x: 310, y: 455, width: 150, height: 18, rotation: 0, opacity: 1,
        locked: false, visible: true, fontSize: 10, fontFamily: 'Inter', color: '#999999', bold: false,
        italic: false, underline: false, align: 'right', shadow: false, letterSpacing: 1, lineHeight: 1.2,
        strokeColor: 'transparent', strokeWidth: 0,
      },
    ],
  },
]

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'minimal', label: 'Minimalista' },
  { id: 'modern', label: 'Moderno' },
  { id: 'promo', label: 'Promoção' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'educacional', label: 'Educacional' },
  { id: 'stories', label: 'Stories' },
  { id: 'branding', label: 'Branding' },
  { id: 'events', label: 'Eventos' },
  { id: 'quotes', label: 'Citações' },
  { id: 'banners', label: 'Banners' },
]
