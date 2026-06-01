import React, { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function getMovies() {
      const response = await fetch("/api/movies");
      const data = await response.json();
      setMovies(data.data);
    }

    getMovies();
  }, []);

  const getMovieDetails = async (id) => {
    const response = await fetch(`/api/movies/${id}`);
    const movie = await response.json();
    setSelectedMovie(movie);
  };

  if (selectedMovie) {
    return (
      <div className="details-container">
        <button
          className="back-button"
        >
          ← Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => {
          let displayValue = value;

          if (key === "release_date") {
            const dateParts = value.split("/");
            if (dateParts.length === 3) {
              displayValue = new Date(
                `19${dateParts[2]}`,
                dateParts[1] - 1,
                dateParts[0]
              ).toLocaleDateString();
            }
          }

          if (key === "runtime") {
            displayValue = `${value} minutes`;
          }

          return (
            <p key={key}>
              <strong>{key}:</strong> {displayValue}
            </p>
          );
        })}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => getMovieDetailss(movie.id)}
          >
            <h2>{movie.title}</h2>

            <p>{movie.tagline}</p>

            <p>{movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;