import { useEffect, useState } from "react";

export const useFavourite = () => {
    const [favourites, setFavourites] = useState<any>([]);
    
    useEffect(()=>{
        const stored = localStorage.getItem('favourites');
        if (stored) {
            setFavourites(JSON.parse(stored));
        }
    },[])

    const saveToStorage = (updated:any[]) =>{
        localStorage.setItem('favourites', JSON.stringify(updated));
        // setFavourites(updated);
    }

    const isFavourite = (id:string) =>{
        return favourites.some((item:any) => item.idMeal === id);
    }

    const addFavourite = (recipe:any) =>{
        const updated = [...favourites, recipe];
        setFavourites(updated);
        saveToStorage(updated);
    }

    const removeFavourite = (id:string) =>{
        const updated = favourites.filter((item:any) => item.idMeal !== id);
        setFavourites(updated);
        saveToStorage(updated);
    }
    return {favourites,isFavourite,addFavourite,removeFavourite};
}
