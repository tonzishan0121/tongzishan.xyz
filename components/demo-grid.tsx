"use client"

import { demos } from "@/lib/demos"
import { DemoCard } from "@/components/demo-card"

export function DemoGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      {demos.map((demo, index) => (
        <DemoCard key={demo.id} demo={demo} index={index} />
      ))}
    </div>
  )
}
