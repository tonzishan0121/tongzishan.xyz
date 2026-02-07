"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Demo } from "@/lib/demos"

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2 }}
      className="group relative flex items-start gap-5 rounded-xl border border-border bg-card p-5 transition-colors duration-200 hover:border-[hsl(0_0%_28%)] cursor-pointer"
    >
      {/* Icon */}
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-lg font-semibold"
        style={{
          backgroundColor: `hsl(${demo.accentHue} 15% 14%)`,
          color: `hsl(${demo.accentHue} 30% 65%)`,
        }}
        aria-hidden="true"
      >
        {demo.initial}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        {/* Title row */}
        <div className="flex items-center gap-2">
          <h2 className="truncate text-[15px] font-semibold leading-tight text-foreground">
            {demo.title}
          </h2>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {demo.description}
        </p>

        {/* Footer: tags + date */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {demo.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
          <span className="ml-auto text-[11px] text-muted-foreground/60 tabular-nums">
            {formatDate(demo.date)}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
