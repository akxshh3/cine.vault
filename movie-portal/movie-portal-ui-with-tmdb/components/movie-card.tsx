import Link from "next/link"
import { Star, ImageIcon } from "lucide-react"
import { tmdbImage } from "@/lib/tmdb-image"

export type Movie = {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  vote_average?: number
  release_date?: string
  first_air_date?: string
}

export function MovieCard({ movie }: { movie: Movie }) {
  const title = movie.title ?? movie.name ?? "Untitled"
  const poster = tmdbImage(movie.poster_path, "w500")
  const year = (movie.release_date ?? movie.first_air_date ?? "").slice(0, 4)
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group block focus:outline-none"
      aria-label={title}
    >
      <div className="poster-shadow relative aspect-[2/3] overflow-hidden rounded-xl bg-muted ring-1 ring-border transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring">
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster || "/placeholder.svg"}
            alt={`${title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageIcon className="h-8 w-8" />
          </div>
        )}

        {rating && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur-sm">
            <Star className="h-3 w-3 fill-primary text-primary" />
            <span>{rating}</span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent p-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="line-clamp-2 text-sm font-semibold text-balance">{title}</p>
          {year && <p className="mt-0.5 text-xs text-muted-foreground">{year}</p>}
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <p className="line-clamp-1 text-sm font-medium">{title}</p>
        {year && <p className="text-xs text-muted-foreground">{year}</p>}
      </div>
    </Link>
  )
}
