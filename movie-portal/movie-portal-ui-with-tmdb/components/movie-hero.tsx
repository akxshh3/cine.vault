import Link from "next/link"
import { Play, Star, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { tmdbImage } from "@/lib/tmdb-image"
import type { Movie } from "@/components/movie-card"

type HeroMovie = Movie & { backdrop_path?: string | null; overview?: string }

export function MovieHero({ movie }: { movie: HeroMovie }) {
  const title = movie.title ?? movie.name ?? "Featured"
  const backdrop = tmdbImage(movie.backdrop_path, "w1280") ?? tmdbImage(movie.poster_path, "w780")
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null
  const year = (movie.release_date ?? movie.first_air_date ?? "").slice(0, 4)

  return (
    <section className="relative isolate w-full overflow-hidden rounded-2xl border border-border">
      <div className="absolute inset-0 -z-10">
        {backdrop && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={backdrop || "/placeholder.svg"}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="flex max-w-2xl flex-col justify-end gap-4 p-6 pt-40 md:p-12 md:pt-64">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          {rating && (
            <span className="flex items-center gap-1 font-medium text-foreground">
              <Star className="h-4 w-4 fill-primary text-primary" />
              {rating}
            </span>
          )}
          {year && <span>{year}</span>}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{title}</h1>

        {movie.overview && (
          <p className="line-clamp-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            {movie.overview}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={`/movie/${movie.id}`}>
              <Play className="h-4 w-4 fill-current" />
              Watch Now
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href={`/movie/${movie.id}`}>
              <Info className="h-4 w-4" />
              More Info
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
