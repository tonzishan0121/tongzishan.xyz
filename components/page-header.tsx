"use client"

import { motion } from "framer-motion"

export function PageHeader() {
  return (
    <header className="mb-10 flex flex-col gap-2">
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-balance text-2xl font-semibold tracking-tight text-foreground"
      >
        Ton's Demo Showcase
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-sm text-muted-foreground"
      >
        A curated collection of frontend experiments and interactive demos.
      </motion.p>
    </header>
  )
}
