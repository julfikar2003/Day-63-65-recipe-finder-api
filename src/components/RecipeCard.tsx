import { Heart, HeartOff } from "lucide-react";
import { useFavourite } from "../hocks/UseFavourite";
import { Link } from "react-router-dom";


const RecipeCard = ({item}:any) => {
  const {isFavourite,addFavourite,removeFavourite} =useFavourite();
  const fav = isFavourite(item.idMeal);
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all relative">
      <img src={item.strMealThumb} alt="" 
      className="w-full h-48 object-cover"/>
    
      <div className="p-4">
    <h2 className="text-lg font-semibold mb-2">{item.strMeal}</h2>
   <Link to={`/recipe/${item.idMeal}`}>
  <span className="text-green-600 hover:underline">View Recipe</span>
</Link>

      </div>
      <button onClick={()=>fav ? removeFavourite(item.idMeal) : addFavourite(item)} className="absolute top-2 right-2 p-2  bg-white rounded-full shadow">
        {
          fav ? <HeartOff className="text-red-500"/> :<Heart className="text-gray-500"/>
        }
      </button>
    </div>
  )
}

export default RecipeCard
