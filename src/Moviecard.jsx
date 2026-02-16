import React, { useState } from "react";

function MovieCard({ movie }) {
  const [showDesc, setShowDesc] = useState(false);

  return (
    <div className="card">
      <img src={movie.img} alt={movie.name}></img>
      <h3>{movie.name}</h3>
      <p>Rating: {movie.rating}</p>
      <p>Release: {movie.date}</p>
      <p>People Watched: {movie.watched}</p>
      <button onClick={() => setShowDesc(!showDesc)}>
        {showDesc ? "Hide" : "Show"} Description
      </button>
      
      {showDesc && <p>{movie.description}</p>}
    </div>

  );
}

export default MovieCard;
