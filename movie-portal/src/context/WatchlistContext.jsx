import { createContext, useState, useEffect } from "react";
export const WatchlistContext = createContext();

export const WatchlistProvider = ({ children}) => {
    const [watchlist, setWatchlist] = useState(() => {
        const saved = localStorage.getItem('movieWatchlist');
        return saved ? JSON.parse(saved) : [];

    });
    useEffect(() => {
        localStorage.setItem('movieWatchlist', JSON.stringify(watchlist));
    }, [watchlist]);
    
     const toggleWatchlist = (movie) => {
        setWatchlist((prev) => {
         const exists = prev.find(m => m.id === movie.id);
         if (exists) return prev.filter(m => m.id !== movie.id);
         return [...prev, movie];
        });

 };
  return (
    <WatchlistContext.Provider value={{ watchlist, toggleWatchlist }}>
        {children}
    </WatchlistContext.Provider>
 );
};