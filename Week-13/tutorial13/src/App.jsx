import React, { useEffect, useState } from "react";
import axios from "axios";
import "./styles.css";
 
const API_KEY = "b1b4afa82ac3a9d6bf296137cc765176";
const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`;
 
function App() {
  const [data, setData] = useState(null);
 
  function fetchAllGenreHandler() {
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        console.log(data);
        console.log(data.genres[0].name);
        console.log(data.genres[1].name);
      });
  }
 
  function getAllGenreWithAxiosHandler() {
    axios.get(url).then((response) => {
      setData(response.data);
    });
  }

  useEffect(() => {
    console.log(data);
  });
 
  return (
    <div className="container">
      <h1>HTTP Request</h1>
      <p className="subtitle">Ambil daftar genre film dari TMDB</p>
 
      <div className="buttons">
        <button onClick={fetchAllGenreHandler}>Get All Genre with Fetch</button>
        <button onClick={getAllGenreWithAxiosHandler}>
          Get All Genre with Axios
        </button>
      </div>
 
      {data && (
        <ul className="genre-list">
          {data.genres.map((genre) => (
            <li key={genre.id}>{genre.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
 
export default App;
 