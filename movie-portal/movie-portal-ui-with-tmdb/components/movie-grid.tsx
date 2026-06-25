import { MovieCard, type Movie } from "@/components/movie-card"

export function MovieGrid({
  title,
  movies,
}: {
  title?: string
  movies: Movie[]
}) {
  return (
    <section className="w-full">
      {title && (
        <div className="mb-4 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-primary" aria-hidden />
          <h2 className="text-xl font-semibold tracking-tight text-balance md:text-2xl">{title}</h2>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}
