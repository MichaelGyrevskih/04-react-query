import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid"
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal"
import fetchMovies from "../../services/movieService"; 
import type { Movie } from "../../types/movie";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie|null>(null);

  async function handleSearch(query: string) {
  setIsLoading(true);
  setIsError(false);
  try {
    const response = await fetchMovies(query);
    if (response.results.length === 0) {
      toast.error("No movies found for your request.");
      setMovies([]);
    } else {
      setMovies(response.results);
    }
  } catch{
    toast.error(`Something went wrong. Please try again.`);
    setMovies([]);
    setIsError(true);
  } finally {
    setIsLoading(false);
  }
}

  return (
    <>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSearch} />
      {isLoading ?
        (<Loader />) : isError ?
        (<ErrorMessage />) :
        (<MovieGrid movies={movies} onSelect={setSelectedMovie} />
      )}
     {selectedMovie !== null && (<MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
)}


    </>
  );
}

export default App;