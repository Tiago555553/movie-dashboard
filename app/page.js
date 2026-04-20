"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  // 🎲 Terms for initial load
  const randomTerms = [
    "love", "life", "family", "city", "night", "dream", 
    "music", "school", "crime", "history", "ocean", 
    "friend", "road", "summer"
  ];

  const getRandomTerm = () => {
    return randomTerms[Math.floor(Math.random() * randomTerms.length)];
  };

  // 🎬 INITIAL SHOWCASE (Fetches 2 pages for 20 movies)
  useEffect(() => {
    const random = getRandomTerm();

    Promise.all([
      fetch(`https://www.omdbapi.com/?s=${random}&page=1&apikey=2fc08e`).then(res => res.json()),
      fetch(`https://www.omdbapi.com/?s=${random}&page=2&apikey=2fc08e`).then(res => res.json())
    ])
      .then(results => {
        const allMovies = results
          .filter(r => r.Response === "True")
          .flatMap(r => r.Search);

        setMovies(allMovies);
      })
      .catch(err => console.error("Error fetching movies:", err));
  }, []);

  // 🔍 USER SEARCH
  useEffect(() => {
    if (!query) return;

    fetch(`https://www.omdbapi.com/?s=${query}&apikey=2fc08e`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      });
  }, [query]);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      setQuery(search);
    }
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Movies Dashboard</h1>

      {/* SEARCH BOX */}
      <div style={styles.searchBox}>
        <input
          style={styles.input}
          type="text"
          placeholder="Search movies and press Enter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>

      {/* GRID */}
      <div style={styles.grid}>
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <div key={`${movie.imdbID}-${index}`} style={styles.card}>
              <img
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                alt={movie.Title}
                style={styles.image}
              />
              <div style={styles.info}>
                <h3 style={styles.movieTitle}>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>No movies found.</p>
        )}
      </div>
    </main>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    backgroundColor: "#0b0b0b",
    minHeight: "100vh",
    color: "#fff",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#d4af37",
    marginBottom: "20px",
  },
  searchBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  },
  input: {
    width: "300px",
    padding: "12px",
    borderRadius: "25px",
    border: "1px solid #d4af37",
    background: "#111",
    color: "#fff",
    outline: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#111",
    borderRadius: "10px",
    overflow: "hidden",
    border: "1px solid #d4af37",
    transition: "0.3s",
  },
  image: {
    width: "100%",
    height: "270px",
    objectFit: "cover",
  },
  info: {
    padding: "10px",
    textAlign: "center",
  },
  movieTitle: {
    fontSize: "1rem",
    margin: "5px 0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }
};