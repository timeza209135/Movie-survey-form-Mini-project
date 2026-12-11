import movies from "../rawdata/movies";

export default function MovieSelect({ value, error, onChange }) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-1.5 text-sm text-gray-600">
        เลือกหนังที่คุณชอบ
        <span className="text-red-500"> *</span>
      </legend>
      <div
        className={`mt-3 flex flex-col gap-4 ${
          error ? "rounded-md border border-red-500 px-3 py-3" : ""
        }`}
      >
        {movies.map((movie) => (
          <label
            key={movie.id}
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              type="radio"
              name="movie"
              value={movie.id}
              checked={value === movie.id}
              onChange={onChange}
              className="mt-1 h-4 w-4 shrink-0 accent-[#7c3aed]"
            />
            <span>
              <span className="block text-sm font-semibold text-gray-900">
                {movie.title} ({movie.year})
              </span>
              <span className="block text-sm text-gray-500">
                Director: {movie.director}
              </span>
            </span>
          </label>
        ))}
      </div>
      {error ? <p className="mt-1 text-sm text-red-500">{error}</p> : null}
    </fieldset>
  );
}
