import React, { useEffect, useState } from "react";
import axios from "axios";
import "./styles.css";
 
const API_KEY = "b1b4afa82ac3a9d6bf296137cc765176";
const URL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`;
const IMG_URL = "https://image.tmdb.org/t/p/w342";
 
function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    axios
      .get(URL)
      .then((response) => {
        setMovies(response.data.results);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
 
  return (
    <div className="container">
      <header className="header">
        <h1>Top Rated Movies</h1>
        <p>List Goated Movies</p>
      </header>
 
      {loading && <p className="status">Load data...</p>}
      {error && (
        <p className="status">
          Failed fetch data: {error}. 
        </p>
      )}
 
      <ol className="movie-list">
        {movies.map((movie, index) => (
          <li className="movie-item" key={movie.id}>
            <div className="movie">
              <div className="poster-wrap">
                {movie.poster_path && (
                  <img
                    className="poster"
                    src={IMG_URL + movie.poster_path}
                    alt={`Poster ${movie.title}`}
                  />
                )}
              </div>
              <div className="content">
                <div className="title-bar">
                  <span className="rank">{index + 1}</span>
                  <h2>{movie.title}</h2>
                </div>
                <div className="info">
                  <p className="rating">Rating {movie.vote_average.toFixed(1)}</p>
                  <p className="overview">{movie.overview}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
 
export default App;
 