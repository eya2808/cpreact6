import { useState } from "react";
import "./section.css";

// MovieCard Component
function MovieCard({ movie }) {
  return (
    <div className="card">
      <img src={movie.posterURL} alt={movie.title} className="poster" />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating} ⭐</p>
    </div>
  );
}

// Filter Component
function Filter({ onFilter }) {
  const handleTitleChange = (e) => onFilter("title", e.target.value);
  const handleRatingChange = (e) => onFilter("rating", e.target.value);

  return (
    <div className="filter">
      <input type="text" placeholder="Search by title" onChange={handleTitleChange} />
      <input type="number" placeholder="Min rating" min="0" max="5" onChange={handleRatingChange} />
    </div>
  );
}

// MovieList Component
function MovieList({ movies }) {
  return (
    <div className="list">
      {movies.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
}

// Main Movies Component
function Movies() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://via.placeholder.com/150",
      rating: 5
    },
    {
      title: "The Dark Knight",
      description: "Gotham's hero fights crime",
      posterURL: "https://via.placeholder.com/150",
      rating: 4
    },
  ]);

  const [filters, setFilters] = useState({ title: "", rating: 0 });
  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", rating: 0 });

  const handleFilter = (field, value) => {
    setFilters({ ...filters, [field]: field === "rating" ? Number(value) : value });
  };

  const handleAddMovie = () => {
    if (newMovie.title && newMovie.description && newMovie.posterURL && newMovie.rating) {
      setMovies([...movies, newMovie]);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    } else {
      alert("Please fill all fields!");
    }
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filters.title.toLowerCase()) &&
      m.rating >= filters.rating
  );

  return (
    <div>
      <Filter onFilter={handleFilter} />

      <div className="add-movie">
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        />
        <input
          type="number"
          placeholder="Rating"
          min="0"
          max="5"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
        />
        <button onClick={handleAddMovie}>Add Movie</button>
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default Movies;
