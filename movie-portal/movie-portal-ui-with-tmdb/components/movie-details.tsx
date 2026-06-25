import { Star, Calendar, Clock, ImageIcon } from "lucide-react"
import { tmdbImage } from "@/lib/tmdb-image"

type Genre = { id: number; name: string }
type CastMember = { id: number; name: string; character?: string; profile_path: string | null }

export type MovieDetail = {
  id: number
  title?: string
  name?: string
  overview?: string
  poster_path: string | null
  backdrop_path?: string | null
  vote_average?: number
  release_date?: string
  runtime?: number
  genres?: Genre[]
  tagline?: string
}

export function MovieDetails({
  movie,
  cast = [],
}: {
  movie: MovieDetail
  cast?: CastMember[]
}) {
  const title = movie.title ?? movie.name ?? "Untitled"
  const poster = tmdbImage(movie.poster_path, "w500")
  const backdrop = tmdbImage(movie.backdrop_path, "w1280")
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null
  const year = (movie.release_date ?? "").slice(0, 4)

  return (
    <article className="w-full">
      {/* Backdrop banner */}
      <div className="relative isolate -mx-4 mb-8 h-[40vh] min-h-64 overflow-hidden md:-mx-6 md:h-[50vh]">
        {backdrop && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={backdrop || "/placeholder.svg"} alt="" className="h-full w-full object-cover object-top" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      </div>

      <div className="-mt-32 flex flex-col gap-8 md:-mt-48 md:flex-row">
        {/* Poster */}
        <div className="poster-shadow relative z-10 mx-auto aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-xl ring-1 ring-border md:mx-0 md:w-64">
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster || "/placeholder.svg"} alt={`${title} poster`} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
              <ImageIcon className="h-8 w-8" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="relative z-10 flex flex-1 flex-col gap-4 pt-4 md:pt-32">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h1>
            {movie.tagline && <p className="mt-1 text-pretty italic text-muted-foreground">{movie.tagline}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {rating && (
              <span className="flex items-center gap-1 font-medium text-foreground">
                <Star className="h-4 w-4 fill-primary text-primary" />
                {rating}
              </span>
            )}
            {year && (
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {year}
              </span>
            )}
            {movie.runtime ? (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {movie.runtime} min
              </span>
            ) : null}
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}

          {movie.overview && (
            <div className="mt-2">
              <h2 className="mb-2 text-lg font-semibold">Overview</h2>
              <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{movie.overview}</p>
            </div>
          )}
        </div>
      </div>

      {/* Cast */}
      {cast.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-primary" aria-hidden />
            <h2 className="text-xl font-semibold tracking-tight">Top Cast</h2>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {cast.slice(0, 12).map((person) => {
              const profile = tmdbImage(person.profile_path, "w185")
              return (
                <div key={person.id} className="w-28 shrink-0">
                  <div className="aspect-[2/3] overflow-hidden rounded-lg bg-muted ring-1 ring-border">
                    {profile ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={profile || "/placeholder.svg"} alt={person.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <ImageIcon className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-1 text-sm font-medium">{person.name}</p>
                  {person.character && (
                    <p className="line-clamp-1 text-xs text-muted-foreground">{person.character}</p>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </article>
  )
}
