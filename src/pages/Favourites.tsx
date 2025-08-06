import RecipeCard from "../components/RecipeCard";
import { useFavourite } from "../hocks/UseFavourite";


const Favourites = () => {
  const {favourites} = useFavourite();
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Favourites Recipe</h1>
      {
        favourites.length === 0 ? (<p className="text-gray-600 text-center">No favourites added yet!.</p>) 
        : 
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {
          favourites.map((item:any)=>(
            <RecipeCard key={item.idMeal} item={item} />
          ))
        }
        </div>
      }
    </div>
  )
}

export default Favourites
