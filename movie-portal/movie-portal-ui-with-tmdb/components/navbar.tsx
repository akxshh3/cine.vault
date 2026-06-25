"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Search, Clapperboard } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Navbar() {
  const router = useRouter()
  const [query, setQuery] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Clapperboard className="h-6 w-6 text-primary" />
          <span className="text-lg tracking-tight">CineVault</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link href="/?cat=popular" className="transition-colors hover:text-foreground">
            Popular
          </Link>
          <Link href="/?cat=top_rated" className="transition-colors hover:text-foreground">
            Top Rated
          </Link>
        </nav>

        <form onSubmit={onSubmit} className="ml-auto w-full max-w-xs">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies..."
              className="pl-9"
              aria-label="Search movies"
            />
          </div>
        </form>
      </div>
    </header>
  )
}
