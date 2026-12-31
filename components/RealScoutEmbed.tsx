"use client"

import { useEffect, useState } from "react"

const AGENT_ID = "QWdlbnQtMjI1MDUw"

type Props = {
  tag: "realscout-advanced-search" | "realscout-office-listings" | "realscout-home-value"
  attrs?: Record<string, string>
}

// Renders one of Dr. Jan Duffy's RealScout widgets (live MLS search, office listings, home value).
// The RealScout script is loaded sitewide in the layout.
export function RealScoutEmbed({ tag, attrs = {} }: Props) {
  const [isClient, setIsClient] = useState(false)
  useEffect(() => setIsClient(true), [])
  if (!isClient) {
    return <div className="h-32 rounded-lg bg-gray-100" aria-hidden="true" />
  }
  const all = { "agent-encoded-id": AGENT_ID, ...attrs }
  const attrText = Object.entries(all)
    .map(([k, v]) => `${k}="${v.replace(/"/g, "&quot;")}"`)
    .join(" ")
  return <div dangerouslySetInnerHTML={{ __html: `<${tag} ${attrText}></${tag}>` }} />
}
