export interface Demo {
  id: string
  title: string
  description: string
  tags: string[]
  date: string
  url?: string
  initial: string
  accentHue: number
}

export const demos: Demo[] = [
  {
    id: "1",
    title: "Reactive Data Dashboard",
    description:
      "Real-time data visualization dashboard with dynamic charts, WebSocket integration, and responsive grid layout for monitoring key metrics.",
    tags: ["React", "D3.js", "TypeScript", "WebSocket"],
    date: "2026-01-15",
    initial: "R",
    accentHue: 200,
  },
  {
    id: "2",
    title: "Vue 3 Composition Playground",
    description:
      "Interactive playground demonstrating Vue 3 Composition API patterns including reactive refs, computed properties, and custom composables.",
    tags: ["Vue 3", "Vite", "TypeScript"],
    date: "2025-12-28",
    initial: "V",
    accentHue: 150,
  },
  {
    id: "3",
    title: "3D Product Configurator",
    description:
      "WebGL-powered 3D product viewer with customizable materials, lighting controls, and camera orbit. Exports configuration as JSON.",
    tags: ["Three.js", "React", "GLSL", "R3F"],
    date: "2025-11-10",
    initial: "3",
    accentHue: 30,
  },
  {
    id: "4",
    title: "Pathfinding Visualizer",
    description:
      "Step-by-step visualization of A*, Dijkstra, and BFS algorithms on a configurable grid with obstacle placement and speed controls.",
    tags: ["Algorithm", "Canvas", "TypeScript"],
    date: "2025-10-22",
    initial: "P",
    accentHue: 340,
  },
  {
    id: "5",
    title: "Motion Design System",
    description:
      "A comprehensive library of reusable animation primitives built with Framer Motion. Includes springs, gestures, layout animations, and shared transitions.",
    tags: ["React", "Framer Motion", "Storybook"],
    date: "2025-09-05",
    initial: "M",
    accentHue: 260,
  },
  {
    id: "6",
    title: "Markdown Note Editor",
    description:
      "Minimal distraction-free writing app with live Markdown preview, syntax highlighting, and local-first architecture using IndexedDB.",
    tags: ["Svelte", "CodeMirror", "IndexedDB"],
    date: "2025-08-18",
    initial: "N",
    accentHue: 50,
  }
]
