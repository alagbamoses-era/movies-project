import {createContext, useState, useContext, useEffect} from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites, setFavourites] = useState([])

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites")
        if (storedFavs) setFavourites(JSON.parse(storedFavs))
    }, [])
    

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favourites))
    }, [favorites])

    // anytime the user add or remove favorite, this will be upadted
    const addTofavorites = (movie) => {
        setFavourites(prev => [...prev, movie])
    }

    const removeFromFavourites = (movieId) => {
        setFavourites(prev => prev.filter(movie = movie.id !== movieId))
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addTofavorites,
        removeFromFavourites,
        isFavorite
    }


    return <MovieContext.Provider value={value}>
        {chidren}
        
    </MovieContext.Provider>
}