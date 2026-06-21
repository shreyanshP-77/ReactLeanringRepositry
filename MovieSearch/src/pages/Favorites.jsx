import '../css/Favorites.css'
import { useMovieContext } from '../context/MovieContext'
import MovieCard from '../components/MovieCard'

function Favorites(){
    const { favorites } = useMovieContext()
    if (favorites) {
        return(
            <div className="Favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        )
    }

    reutrn(
        <div className="favorites-empty">
            <h2>No Movies in Favorites currently...</h2>
        </div>
    )
}

export default Favorites