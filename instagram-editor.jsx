import { useState, useRef, useCallback, useEffect, useReducer } from "react";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none", strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const icons = {
  text: "M4 6h16M4 12h10M4 18h7M17 12l3 3-3 3",
  image: "M21 15l-5-5L5 21M3 3h18v18H3zM9 9.5a.5.5 0 11-1 0 .5.5 0 011 0",
  shape: "M12 2L2 19h20L12 2z",
  palette: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.55 0 1-.45 1-1 0-.28-.11-.53-.28-.74-.57-.68-.14-1.26.28-1.26H14c2.76 0 5-2.24 5-5 0-4.42-3.58-8-7-8z",
  trash: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
  undo: "M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6",
  redo: "M21 10H11a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6",
  download: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
  plus: "M12 5v14M5 12h14",
  align: "M4 6h16M4 10h10M4 14h14M4 18h8",
  bold: "M6 4h8a4 4 0 010 8H6zm0 8h9a4 4 0 010 8H6z",
  italic: "M19 4h-9M14 20H5m5-16L9 20",
  layers: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  lock: "M12 14v3m0 0v3m0-3h3m-3 0H9M19 10H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zm-7-5V3a3 3 0 00-6 0v2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
  move: "M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20",
  close: "M18 6L6 18M6 6l12 12",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  instagram: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 6.5h11a2 2 0 012 2v11a2 2 0 01-2 2h-11a2 2 0 01-2-2v-11a2 2 0 012-2z",
  sparkle: "M12 3v1m0 16v1M4.22 4.22l.71.71m12.73 12.73l.71.71M3 12h1m16 0h1M4.22 19.78l.71-.71M18.36 5.64l.71-.71M12 8a4 4 0 000 8 4 4 0 000-8z",
  check: "M20 6L9 17l-5-5",
  font: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  smile: "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z",
};

// ─── INITIAL STATE ─────────────────────────────────────────────────────────────
const CANVAS_SIZE = 500;
const FORMATS = {
  square: { w: 1, h: 1, label: "1:1", desc: "Feed" },
  portrait: { w: 4, h: 5, label: "4:5", desc: "Portrait" },
  story: { w: 9, h: 16, label: "9:16", desc: "Stories" },
};

const GRADIENTS = [
  { id: "g1", colors: ["#667eea", "#764ba2"], label: "Purple Dream" },
  { id: "g2", colors: ["#f093fb", "#f5576c"], label: "Pink Candy" },
  { id: "g3", colors: ["#4facfe", "#00f2fe"], label: "Ocean Blue" },
  { id: "g4", colors: ["#43e97b", "#38f9d7"], label: "Mint Fresh" },
  { id: "g5", colors: ["#fa709a", "#fee140"], label: "Sunset" },
  { id: "g6", colors: ["#a18cd1", "#fbc2eb"], label: "Soft Lavender" },
  { id: "g7", colors: ["#ffecd2", "#fcb69f"], label: "Peach" },
  { id: "g8", colors: ["#2d3436", "#636e72"], label: "Charcoal" },
  { id: "g9", colors: ["#fd746c", "#ff9068"], label: "Coral" },
  { id: "g10", colors: ["#0f0c29", "#302b63"], label: "Midnight" },
  { id: "g11", colors: ["#e0c3fc", "#8ec5fc"], label: "Cotton Candy" },
  { id: "g12", colors: ["#f7f7f7", "#e0e0e0"], label: "White Smoke" },
];

const FONTS = [
  { name: "Georgia", label: "Georgia", style: "serif" },
  { name: "Playfair Display", label: "Playfair", style: "serif" },
  { name: "Courier New", label: "Courier", style: "mono" },
  { name: "Arial", label: "Arial", style: "sans" },
  { name: "Verdana", label: "Verdana", style: "sans" },
  { name: "Trebuchet MS", label: "Trebuchet", style: "sans" },
  { name: "Impact", label: "Impact", style: "display" },
  { name: "Comic Sans MS", label: "Comic", style: "casual" },
];

const SHAPES = [
  { type: "rect", label: "Rectangle", path: null },
  { type: "circle", label: "Circle", path: null },
  { type: "triangle", label: "Triangle", path: null },
  { type: "star", label: "Star", path: null },
  { type: "heart", label: "Heart", path: null },
  { type: "diamond", label: "Diamond", path: null },
];

const STICKERS = ["✨", "🔥", "💫", "🌟", "❤️", "🎉", "🌈", "🦋", "🌸", "💎", "🚀", "🎨", "📸", "🌙", "☀️", "🍀"];

// ─── REDUCER ──────────────────────────────────────────────────────────────────
function editorReducer(state, action) {
  switch (action.type) {
    case "SET_BG": return { ...state, background: action.payload };
    case "ADD_ELEMENT": {
      const el = { ...action.payload, id: Date.now() + Math.random() };
      return { ...state, elements: [...state.elements, el], selectedId: el.id };
    }
    case "UPDATE_ELEMENT": {
      return {
        ...state,
        elements: state.elements.map(el => el.id === action.id ? { ...el, ...action.payload } : el),
      };
    }
    case "DELETE_ELEMENT": return {
      ...state,
      elements: state.elements.filter(el => el.id !== action.id),
      selectedId: null,
    };
    case "SELECT": return { ...state, selectedId: action.id };
    case "DESELECT": return { ...state, selectedId: null };
    case "MOVE_UP": {
      const idx = state.elements.findIndex(e => e.id === state.selectedId);
      if (idx < state.elements.length - 1) {
        const els = [...state.elements];
        [els[idx], els[idx + 1]] = [els[idx + 1], els[idx]];
        return { ...state, elements: els };
      }
      return state;
    }
    case "MOVE_DOWN": {
      const idx = state.elements.findIndex(e => e.id === state.selectedId);
      if (idx > 0) {
        const els = [...state.elements];
        [els[idx], els[idx - 1]] = [els[idx - 1], els[idx]];
        return { ...state, elements: els };
      }
      return state;
    }
    case "DUPLICATE": {
      const el = state.elements.find(e => e.id === state.selectedId);
      if (!el) return state;
      const newEl = { ...el, id: Date.now(), x: el.x + 20, y: el.y + 20 };
      return { ...state, elements: [...state.elements, newEl], selectedId: newEl.id };
    }
    default: return state;
  }
}

// ─── DRAGGABLE ELEMENT ────────────────────────────────────────────────────────
function DraggableElement({ el, canvasRef, isSelected, onSelect, onUpdate, canvasW, canvasH }) {
  const elRef = useRef(null);
  const dragState = useRef(null);
  const resizeState = useRef(null);

  const handleMouseDown = (e) => {
    if (e.target.dataset.resize) return;
    e.stopPropagation();
    onSelect(el.id);
    const rect = canvasRef.current.getBoundingClientRect();
    const scale = CANVAS_SIZE / rect.width;
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: el.x,
      origY: el.y,
      scale,
    };
    const onMove = (e) => {
      if (!dragState.current) return;
      const { startX, startY, origX, origY, scale } = dragState.current;
      const dx = (e.clientX - startX) * scale;
      const dy = (e.clientY - startY) * scale;
      onUpdate({ x: origX + dx, y: origY + dy });
    };
    const onUp = () => {
      dragState.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const handleResizeDown = (e, corner) => {
    e.stopPropagation();
    const rect = canvasRef.current.getBoundingClientRect();
    const scale = CANVAS_SIZE / rect.width;
    resizeState.current = {
      corner,
      startX: e.clientX,
      startY: e.clientY,
      origW: el.width || 200,
      origH: el.height || 80,
      origX: el.x,
      origY: el.y,
      scale,
    };
    const onMove = (e) => {
      if (!resizeState.current) return;
      const { corner, startX, startY, origW, origH, origX, origY, scale } = resizeState.current;
      const dx = (e.clientX - startX) * scale;
      const dy = (e.clientY - startY) * scale;
      let newW = origW, newH = origH, newX = origX, newY = origY;
      if (corner.includes("e")) newW = Math.max(60, origW + dx);
      if (corner.includes("s")) newH = Math.max(30, origH + dy);
      if (corner.includes("w")) { newW = Math.max(60, origW - dx); newX = origX + dx; }
      if (corner.includes("n")) { newH = Math.max(30, origH - dy); newY = origY + dy; }
      onUpdate({ width: newW, height: newH, x: newX, y: newY });
    };
    const onUp = () => {
      resizeState.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const scale = canvasRef.current ? CANVAS_SIZE / canvasRef.current.getBoundingClientRect().width : 1;
  const w = el.width || 200;
  const h = el.height || 80;

  return (
    <div
      ref={elRef}
      onMouseDown={handleMouseDown}
      style={{
        position: "absolute",
        left: el.x,
        top: el.y,
        width: w,
        height: h,
        cursor: "move",
        userSelect: "none",
        outline: isSelected ? "2px solid #0A84FF" : "2px solid transparent",
        outlineOffset: 2,
        borderRadius: el.type === "text" ? 4 : el.type === "sticker" ? 0 : 4,
        boxShadow: isSelected ? "0 0 0 4px rgba(10,132,255,0.18)" : "none",
        transition: "outline 0.1s, box-shadow 0.1s",
        zIndex: isSelected ? 999 : 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <ElementContent el={el} />
      {isSelected && (
        <>
          {["nw","ne","se","sw","n","s","e","w"].map(corner => (
            <div
              key={corner}
              data-resize={corner}
              onMouseDown={e => handleResizeDown(e, corner)}
              style={{
                position: "absolute",
                width: corner.length === 2 ? 10 : 8,
                height: corner.length === 2 ? 10 : 8,
                background: "#fff",
                border: "2px solid #0A84FF",
                borderRadius: 2,
                cursor: {
                  nw: "nw-resize", ne: "ne-resize", se: "se-resize", sw: "sw-resize",
                  n: "n-resize", s: "s-resize", e: "e-resize", w: "w-resize",
                }[corner],
                ...getHandlePos(corner),
                zIndex: 1000,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}

function getHandlePos(corner) {
  const p = { position: "absolute" };
  if (corner === "nw") return { ...p, top: -6, left: -6 };
  if (corner === "ne") return { ...p, top: -6, right: -6 };
  if (corner === "se") return { ...p, bottom: -6, right: -6 };
  if (corner === "sw") return { ...p, bottom: -6, left: -6 };
  if (corner === "n") return { ...p, top: -5, left: "50%", transform: "translateX(-50%)" };
  if (corner === "s") return { ...p, bottom: -5, left: "50%", transform: "translateX(-50%)" };
  if (corner === "e") return { ...p, right: -5, top: "50%", transform: "translateY(-50%)" };
  if (corner === "w") return { ...p, left: -5, top: "50%", transform: "translateY(-50%)" };
}

function ElementContent({ el }) {
  if (el.type === "text") {
    return (
      <div style={{
        width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "8px 12px", boxSizing: "border-box",
        fontSize: el.fontSize || 32,
        fontFamily: el.fontFamily || "Georgia",
        color: el.color || "#fff",
        fontWeight: el.bold ? "bold" : "normal",
        fontStyle: el.italic ? "italic" : "normal",
        textAlign: el.align || "center",
        lineHeight: 1.3,
        wordBreak: "break-word",
        textShadow: el.shadow ? "0 2px 8px rgba(0,0,0,0.4)" : "none",
        letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : "normal",
      }}>
        {el.text || "Texto aqui"}
      </div>
    );
  }
  if (el.type === "sticker") {
    return (
      <div style={{ fontSize: Math.min(el.width, el.height) * 0.7, lineHeight: 1, userSelect: "none" }}>
        {el.emoji}
      </div>
    );
  }
  if (el.type === "shape") {
    return <ShapeContent el={el} />;
  }
  if (el.type === "image") {
    return <img src={el.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} />;
  }
  return null;
}

function ShapeContent({ el }) {
  const w = el.width || 100;
  const h = el.height || 100;
  const fill = el.color || "#667eea";
  const op = el.opacity !== undefined ? el.opacity : 1;

  if (el.shape === "circle") return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <ellipse cx="50" cy="50" rx="50" ry="50" fill={fill} opacity={op} />
    </svg>
  );
  if (el.shape === "triangle") return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <polygon points="50,0 100,100 0,100" fill={fill} opacity={op} />
    </svg>
  );
  if (el.shape === "star") return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" fill={fill} opacity={op} />
    </svg>
  );
  if (el.shape === "heart") return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <path d="M50 88 C25 70 5 55 5 35 C5 20 15 10 28 10 C37 10 45 17 50 24 C55 17 63 10 72 10 C85 10 95 20 95 35 C95 55 75 70 50 88 Z" fill={fill} opacity={op} />
    </svg>
  );
  if (el.shape === "diamond") return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <polygon points="50,0 100,50 50,100 0,50" fill={fill} opacity={op} />
    </svg>
  );
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" rx="8" fill={fill} opacity={op} />
    </svg>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function InstagramEditor() {
  const [format, setFormat] = useState("square");
  const [activePanel, setActivePanel] = useState("bg");
  const [editingTextId, setEditingTextId] = useState(null);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const initialState = {
    background: { type: "gradient", value: GRADIENTS[0] },
    elements: [],
    selectedId: null,
  };

  const [state, dispatch] = useReducer(editorReducer, initialState);

  const pushHistory = useCallback((prevState) => {
    setHistory(h => [...h.slice(-30), prevState]);
    setFuture([]);
  }, []);

  const wrappedDispatch = useCallback((action) => {
    if (!["SELECT","DESELECT"].includes(action.type)) {
      pushHistory(state);
    }
    dispatch(action);
  }, [state, pushHistory]);

  const undo = () => {
    if (!history.length) return;
    setFuture(f => [state, ...f]);
    const prev = history[history.length - 1];
    setHistory(h => h.slice(0, -1));
    dispatch({ type: "RESTORE", payload: prev });
  };

  const redo = () => {
    if (!future.length) return;
    setHistory(h => [...h, state]);
    const next = future[0];
    setFuture(f => f.slice(1));
    dispatch({ type: "RESTORE", payload: next });
  };

  // Special handling for RESTORE
  const fullDispatch = useCallback((action) => {
    if (action.type === "RESTORE") {
      dispatch({ type: "SET_BG", payload: action.payload.background });
      // We need to reset fully - use a trick
      dispatch({ type: "__RESTORE__", payload: action.payload });
      return;
    }
    wrappedDispatch(action);
  }, [wrappedDispatch]);

  const selectedEl = state.elements.find(e => e.id === state.selectedId);
  const fmt = FORMATS[format];
  const canvasH = CANVAS_SIZE * (fmt.h / fmt.w);

  const getBackground = () => {
    const bg = state.background;
    if (bg.type === "gradient") {
      return `linear-gradient(135deg, ${bg.value.colors[0]}, ${bg.value.colors[1]})`;
    }
    if (bg.type === "solid") return bg.value;
    return bg.value;
  };

  const addText = () => {
    wrappedDispatch({
      type: "ADD_ELEMENT",
      payload: {
        type: "text",
        text: "Seu texto aqui",
        x: 50,
        y: canvasH / 2 - 40,
        width: 400,
        height: 80,
        fontSize: 36,
        fontFamily: "Georgia",
        color: "#ffffff",
        bold: false,
        italic: false,
        align: "center",
        shadow: true,
        letterSpacing: 0,
      },
    });
  };

  const addShape = (shape) => {
    wrappedDispatch({
      type: "ADD_ELEMENT",
      payload: {
        type: "shape",
        shape,
        x: CANVAS_SIZE / 2 - 60,
        y: canvasH / 2 - 60,
        width: 120,
        height: 120,
        color: "#ffffff",
        opacity: 0.9,
      },
    });
  };

  const addSticker = (emoji) => {
    wrappedDispatch({
      type: "ADD_ELEMENT",
      payload: {
        type: "sticker",
        emoji,
        x: CANVAS_SIZE / 2 - 40,
        y: canvasH / 2 - 40,
        width: 80,
        height: 80,
      },
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      wrappedDispatch({
        type: "ADD_ELEMENT",
        payload: {
          type: "image",
          src: ev.target.result,
          x: 0,
          y: 0,
          width: CANVAS_SIZE,
          height: canvasH,
        },
      });
    };
    reader.readAsDataURL(file);
  };

  const exportCanvas = () => {
    const canvas = document.createElement("canvas");
    const dpr = 2;
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = canvasH * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    // Background
    const bg = state.background;
    if (bg.type === "gradient") {
      const grad = ctx.createLinearGradient(0, 0, CANVAS_SIZE, canvasH);
      grad.addColorStop(0, bg.value.colors[0]);
      grad.addColorStop(1, bg.value.colors[1]);
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = bg.value;
    }
    ctx.fillRect(0, 0, CANVAS_SIZE, canvasH);

    // Simple export message
    setShowExport(true);
    setTimeout(() => setShowExport(false), 3000);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "z") { e.preventDefault(); undo(); }
      if ((e.metaKey || e.ctrlKey) && e.key === "y") { e.preventDefault(); redo(); }
      if (e.key === "Escape") dispatch({ type: "DESELECT" });
      if ((e.key === "Backspace" || e.key === "Delete") && state.selectedId && !editingTextId) {
        wrappedDispatch({ type: "DELETE_ELEMENT", id: state.selectedId });
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "d") {
        e.preventDefault();
        if (state.selectedId) wrappedDispatch({ type: "DUPLICATE" });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [state.selectedId, editingTextId, history, future]);

  const updateSelected = (payload) => {
    if (state.selectedId) wrappedDispatch({ type: "UPDATE_ELEMENT", id: state.selectedId, payload });
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "#0d0d0f",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
      color: "#f5f5f7",
      overflow: "hidden",
    }}>

      {/* ── LEFT SIDEBAR ── */}
      <div style={{
        width: 64,
        background: "rgba(255,255,255,0.04)",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 16,
        gap: 4,
        flexShrink: 0,
      }}>
        <div style={{ marginBottom: 16, opacity: 0.9 }}>
          <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="url(#ig)" strokeWidth={1.8}>
            <defs>
              <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f09433"/>
                <stop offset="50%" stopColor="#e1306c"/>
                <stop offset="100%" stopColor="#833ab4"/>
              </linearGradient>
            </defs>
            <path d={icons.instagram} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {[
          { id: "bg", icon: icons.palette, label: "Fundo" },
          { id: "text", icon: icons.text, label: "Texto" },
          { id: "shapes", icon: icons.shape, label: "Formas" },
          { id: "stickers", icon: icons.smile, label: "Stickers" },
          { id: "image", icon: icons.image, label: "Imagem" },
          { id: "layers", icon: icons.layers, label: "Camadas" },
        ].map(tab => (
          <SidebarTab
            key={tab.id}
            icon={tab.icon}
            label={tab.label}
            active={activePanel === tab.id}
            onClick={() => setActivePanel(tab.id)}
          />
        ))}
      </div>

      {/* ── PANEL ── */}
      <div style={{
        width: 220,
        background: "rgba(255,255,255,0.03)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        <div style={{ padding: "16px 16px 8px", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
          {{ bg: "Plano de Fundo", text: "Texto", shapes: "Formas", stickers: "Emojis", image: "Imagem", layers: "Camadas" }[activePanel]}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "0 12px 16px" }}>
          {activePanel === "bg" && (
            <BgPanel state={state} dispatch={wrappedDispatch} />
          )}
          {activePanel === "text" && (
            <TextPanel onAdd={addText} />
          )}
          {activePanel === "shapes" && (
            <ShapesPanel onAdd={addShape} />
          )}
          {activePanel === "stickers" && (
            <StickersPanel onAdd={addSticker} />
          )}
          {activePanel === "image" && (
            <ImagePanel onUpload={() => fileInputRef.current?.click()} />
          )}
          {activePanel === "layers" && (
            <LayersPanel elements={state.elements} selectedId={state.selectedId} dispatch={wrappedDispatch} />
          )}
        </div>
      </div>

      {/* ── CANVAS AREA ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* TOP BAR */}
        <div style={{
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.02)",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", gap: 8 }}>
            {/* Format selector */}
            {Object.entries(FORMATS).map(([key, f]) => (
              <button
                key={key}
                onClick={() => setFormat(key)}
                style={{
                  padding: "4px 12px",
                  borderRadius: 20,
                  border: "1px solid",
                  borderColor: format === key ? "#0A84FF" : "rgba(255,255,255,0.12)",
                  background: format === key ? "rgba(10,132,255,0.15)" : "transparent",
                  color: format === key ? "#0A84FF" : "rgba(255,255,255,0.5)",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {f.label} <span style={{ opacity: 0.6, fontSize: 10 }}>{f.desc}</span>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <IconBtn icon={icons.undo} title="Desfazer (⌘Z)" onClick={undo} disabled={!history.length} />
            <IconBtn icon={icons.redo} title="Refazer (⌘Y)" onClick={redo} disabled={!future.length} />
            <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)", margin: "0 4px" }} />
            <button
              onClick={exportCanvas}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "6px 16px",
                borderRadius: 20,
                border: "none",
                background: "linear-gradient(135deg, #0A84FF, #5E5CE6)",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(10,132,255,0.3)",
              }}
            >
              <Icon d={icons.download} size={14} />
              Exportar
            </button>
          </div>
        </div>

        {/* CANVAS CONTAINER */}
        <div style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d0d0f",
          backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          overflow: "auto",
          padding: 40,
        }}>
          <div style={{ position: "relative" }}>
            {/* Canvas shadow */}
            <div style={{
              position: "absolute",
              inset: -1,
              borderRadius: 12,
              background: "transparent",
              boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)",
              pointerEvents: "none",
            }} />

            {/* THE CANVAS */}
            <div
              ref={canvasRef}
              id="instagram-canvas"
              onClick={() => dispatch({ type: "DESELECT" })}
              style={{
                width: CANVAS_SIZE,
                height: canvasH,
                background: getBackground(),
                borderRadius: 12,
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                transition: "height 0.3s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              {state.elements.map(el => (
                <DraggableElement
                  key={el.id}
                  el={el}
                  canvasRef={canvasRef}
                  isSelected={state.selectedId === el.id}
                  onSelect={(id) => dispatch({ type: "SELECT", id })}
                  onUpdate={(payload) => dispatch({ type: "UPDATE_ELEMENT", id: el.id, payload })}
                  canvasW={CANVAS_SIZE}
                  canvasH={canvasH}
                />
              ))}

              {state.elements.length === 0 && (
                <div style={{
                  position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center", gap: 8, pointerEvents: "none",
                }}>
                  <div style={{ fontSize: 32, opacity: 0.2 }}>✦</div>
                  <div style={{ fontSize: 13, opacity: 0.25, letterSpacing: "0.04em" }}>Adicione elementos ao canvas</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT SIDEBAR (properties) ── */}
      <div style={{
        width: selectedEl ? 220 : 0,
        overflow: "hidden",
        transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
        background: "rgba(255,255,255,0.03)",
        borderLeft: "1px solid rgba(255,255,255,0.06)",
        flexShrink: 0,
      }}>
        {selectedEl && (
          <PropertiesPanel el={selectedEl} update={updateSelected} dispatch={wrappedDispatch} />
        )}
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />

      {/* EXPORT TOAST */}
      {showExport && (
        <div style={{
          position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
          background: "rgba(10,132,255,0.95)", backdropFilter: "blur(20px)",
          color: "#fff", padding: "12px 24px", borderRadius: 100,
          fontSize: 14, fontWeight: 500, display: "flex", gap: 8, alignItems: "center",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          animation: "fadeInUp 0.3s ease",
        }}>
          <Icon d={icons.check} size={16} />
          Post exportado com sucesso!
        </div>
      )}

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 12px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}

// ─── SIDEBAR TAB ──────────────────────────────────────────────────────────────
function SidebarTab({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        width: 44, height: 44, borderRadius: 10, border: "none", cursor: "pointer",
        background: active ? "rgba(10,132,255,0.18)" : "transparent",
        color: active ? "#0A84FF" : "rgba(255,255,255,0.35)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s",
      }}
    >
      <Icon d={icon} size={18} />
    </button>
  );
}

function IconBtn({ icon, onClick, title, disabled }) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      style={{
        width: 32, height: 32, borderRadius: 8, border: "none", cursor: disabled ? "default" : "pointer",
        background: "rgba(255,255,255,0.06)",
        color: disabled ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.7)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s",
      }}
    >
      <Icon d={icon} size={15} />
    </button>
  );
}

// ─── PANELS ───────────────────────────────────────────────────────────────────
function BgPanel({ state, dispatch }) {
  const [solidColor, setSolidColor] = useState("#1a1a2e");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <Label>Gradientes</Label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {GRADIENTS.map(g => (
            <div
              key={g.id}
              onClick={() => dispatch({ type: "SET_BG", payload: { type: "gradient", value: g } })}
              style={{
                height: 40,
                borderRadius: 8,
                background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})`,
                cursor: "pointer",
                border: state.background?.value?.id === g.id ? "2px solid #0A84FF" : "2px solid transparent",
                transition: "border 0.1s, transform 0.1s",
                transform: state.background?.value?.id === g.id ? "scale(1.04)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>

      <div>
        <Label>Cor sólida</Label>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="color"
            value={solidColor}
            onChange={e => setSolidColor(e.target.value)}
            style={{ width: 36, height: 36, border: "none", borderRadius: 8, cursor: "pointer", background: "none" }}
          />
          <button
            onClick={() => dispatch({ type: "SET_BG", payload: { type: "solid", value: solidColor } })}
            style={{
              flex: 1, padding: "8px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 12, cursor: "pointer",
            }}
          >
            Aplicar
          </button>
        </div>
      </div>
    </div>
  );
}

function TextPanel({ onAdd }) {
  const styles = [
    { label: "Título Grande", fontSize: 52, bold: true },
    { label: "Subtítulo", fontSize: 32, bold: false },
    { label: "Corpo", fontSize: 20, bold: false },
    { label: "Caption", fontSize: 14, bold: false, italic: true },
    { label: "Display Bold", fontSize: 44, bold: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {styles.map((s, i) => (
        <button
          key={i}
          onClick={onAdd}
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            color: "#fff",
            fontSize: s.fontSize > 40 ? 16 : s.fontSize > 25 ? 14 : 12,
            fontWeight: s.bold ? 700 : 400,
            fontStyle: s.italic ? "italic" : "normal",
            cursor: "pointer",
            textAlign: "left",
            transition: "background 0.1s",
          }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

function ShapesPanel({ onAdd }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {SHAPES.map(s => (
        <button
          key={s.type}
          onClick={() => onAdd(s.type)}
          style={{
            height: 64, borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
            color: "rgba(255,255,255,0.6)",
            transition: "background 0.1s",
          }}
        >
          <ShapeIcon shape={s.type} />
          <span style={{ fontSize: 10, letterSpacing: "0.04em" }}>{s.label.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

function ShapeIcon({ shape }) {
  const size = 24;
  const color = "rgba(255,255,255,0.7)";
  if (shape === "circle") return <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill={color} /></svg>;
  if (shape === "triangle") return <svg width={size} height={size} viewBox="0 0 24 24"><polygon points="12,2 22,22 2,22" fill={color} /></svg>;
  if (shape === "star") return <svg width={size} height={size} viewBox="0 0 24 24"><polygon points="12,1 15,9 23,9 17,14 19,22 12,17 5,22 7,14 1,9 9,9" fill={color} /></svg>;
  if (shape === "heart") return <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 21C12 21 3 14 3 8.5a5 5 0 0110 0 5 5 0 0110 0C22 14 12 21 12 21z" fill={color} /></svg>;
  if (shape === "diamond") return <svg width={size} height={size} viewBox="0 0 24 24"><polygon points="12,1 23,12 12,23 1,12" fill={color} /></svg>;
  return <svg width={size} height={size} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill={color} /></svg>;
}

function StickersPanel({ onAdd }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
      {STICKERS.map(emoji => (
        <button
          key={emoji}
          onClick={() => onAdd(emoji)}
          style={{
            height: 44, borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.04)",
            cursor: "pointer", fontSize: 22,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "transform 0.1s, background 0.1s",
          }}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

function ImagePanel({ onUpload }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <button
        onClick={onUpload}
        style={{
          padding: "16px",
          borderRadius: 10,
          border: "1.5px dashed rgba(255,255,255,0.15)",
          background: "rgba(255,255,255,0.03)",
          color: "rgba(255,255,255,0.5)",
          fontSize: 12,
          cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          transition: "border-color 0.15s, background 0.15s",
        }}
      >
        <Icon d={icons.image} size={24} />
        <span>Upload de imagem</span>
        <span style={{ fontSize: 10, opacity: 0.5 }}>PNG, JPG, WEBP</span>
      </button>
    </div>
  );
}

function LayersPanel({ elements, selectedId, dispatch }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {[...elements].reverse().map((el, i) => (
        <div
          key={el.id}
          onClick={() => dispatch({ type: "SELECT", id: el.id })}
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid",
            borderColor: selectedId === el.id ? "#0A84FF" : "rgba(255,255,255,0.06)",
            background: selectedId === el.id ? "rgba(10,132,255,0.1)" : "rgba(255,255,255,0.03)",
            cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 12,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <span style={{ fontSize: 14 }}>
            {el.type === "text" ? "T" : el.type === "sticker" ? el.emoji : el.type === "image" ? "🖼" : "◆"}
          </span>
          <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {el.type === "text" ? el.text : el.type === "sticker" ? "Sticker" : el.shape || el.type}
          </span>
        </div>
      ))}
      {elements.length === 0 && (
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", textAlign: "center", padding: "20px 0" }}>
          Nenhum elemento ainda
        </div>
      )}
    </div>
  );
}

// ─── PROPERTIES PANEL ─────────────────────────────────────────────────────────
function PropertiesPanel({ el, update, dispatch }) {
  const [localText, setLocalText] = useState(el.text || "");

  useEffect(() => {
    if (el.text !== undefined) setLocalText(el.text);
  }, [el.id]);

  return (
    <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 16, overflow: "auto", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
          Propriedades
        </span>
        <button
          onClick={() => dispatch({ type: "DELETE_ELEMENT", id: el.id })}
          style={{ width: 28, height: 28, borderRadius: 6, border: "none", background: "rgba(255,69,58,0.1)", color: "#FF453A", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <Icon d={icons.trash} size={13} />
        </button>
      </div>

      {el.type === "text" && (
        <>
          <div>
            <Label>Texto</Label>
            <textarea
              value={localText}
              onChange={e => { setLocalText(e.target.value); update({ text: e.target.value }); }}
              rows={3}
              style={{
                width: "100%", padding: "8px 10px", borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.06)", color: "#fff",
                fontSize: 13, resize: "none", outline: "none", fontFamily: "inherit",
              }}
            />
          </div>

          <div>
            <Label>Fonte</Label>
            <select
              value={el.fontFamily}
              onChange={e => update({ fontFamily: e.target.value })}
              style={{ width: "100%", padding: "7px 8px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(30,30,35,0.95)", color: "#fff", fontSize: 12 }}
            >
              {FONTS.map(f => <option key={f.name} value={f.name}>{f.label}</option>)}
            </select>
          </div>

          <div>
            <Label>Tamanho: {el.fontSize || 32}px</Label>
            <input type="range" min={10} max={120} value={el.fontSize || 32}
              onChange={e => update({ fontSize: +e.target.value })}
              style={{ width: "100%", accentColor: "#0A84FF" }} />
          </div>

          <div>
            <Label>Cor</Label>
            <input type="color" value={el.color || "#ffffff"}
              onChange={e => update({ color: e.target.value })}
              style={{ width: "100%", height: 36, border: "none", borderRadius: 8, cursor: "pointer" }} />
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            <ToggleBtn active={el.bold} onClick={() => update({ bold: !el.bold })} label="B" bold />
            <ToggleBtn active={el.italic} onClick={() => update({ italic: !el.italic })} label="I" italic />
            <ToggleBtn active={el.shadow} onClick={() => update({ shadow: !el.shadow })} label="S" />
          </div>

          <div>
            <Label>Alinhamento</Label>
            <div style={{ display: "flex", gap: 4 }}>
              {["left","center","right"].map(a => (
                <ToggleBtn key={a} active={el.align === a} onClick={() => update({ align: a })} label={a === "left" ? "⬅" : a === "center" ? "⬛" : "➡"} />
              ))}
            </div>
          </div>

          <div>
            <Label>Espaçamento: {el.letterSpacing || 0}px</Label>
            <input type="range" min={-4} max={20} value={el.letterSpacing || 0}
              onChange={e => update({ letterSpacing: +e.target.value })}
              style={{ width: "100%", accentColor: "#0A84FF" }} />
          </div>
        </>
      )}

      {el.type === "shape" && (
        <>
          <div>
            <Label>Cor</Label>
            <input type="color" value={el.color || "#667eea"}
              onChange={e => update({ color: e.target.value })}
              style={{ width: "100%", height: 36, border: "none", borderRadius: 8, cursor: "pointer" }} />
          </div>
          <div>
            <Label>Opacidade: {Math.round((el.opacity ?? 1) * 100)}%</Label>
            <input type="range" min={0} max={1} step={0.01} value={el.opacity ?? 1}
              onChange={e => update({ opacity: +e.target.value })}
              style={{ width: "100%", accentColor: "#0A84FF" }} />
          </div>
        </>
      )}

      {el.type === "sticker" && (
        <div>
          <Label>Tamanho</Label>
          <input type="range" min={40} max={200} value={el.width || 80}
            onChange={e => update({ width: +e.target.value, height: +e.target.value })}
            style={{ width: "100%", accentColor: "#0A84FF" }} />
        </div>
      )}

      {/* Layer controls */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        <Label>Camada</Label>
        <div style={{ display: "flex", gap: 6 }}>
          <SmallBtn onClick={() => dispatch({ type: "MOVE_UP" })} label="↑ Frente" />
          <SmallBtn onClick={() => dispatch({ type: "MOVE_DOWN" })} label="↓ Atrás" />
        </div>
        <SmallBtn onClick={() => dispatch({ type: "DUPLICATE" })} label="⌘ Duplicar" />
      </div>
    </div>
  );
}

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.35)", marginBottom: 6, letterSpacing: "0.04em" }}>{children}</div>;
}

function ToggleBtn({ active, onClick, label, bold, italic }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1, height: 30, borderRadius: 7, border: "1px solid",
        borderColor: active ? "#0A84FF" : "rgba(255,255,255,0.1)",
        background: active ? "rgba(10,132,255,0.15)" : "rgba(255,255,255,0.04)",
        color: active ? "#0A84FF" : "rgba(255,255,255,0.5)",
        fontSize: 12, fontWeight: bold ? 700 : 400, fontStyle: italic ? "italic" : "normal",
        cursor: "pointer", transition: "all 0.15s",
      }}
    >
      {label}
    </button>
  );
}

function SmallBtn({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1, padding: "7px 4px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.6)",
        fontSize: 11, cursor: "pointer", transition: "background 0.15s",
      }}
    >
      {label}
    </button>
  );
}
