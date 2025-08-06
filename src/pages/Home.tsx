import { useState } from "react"
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import { useQuery } from "@tanstack/react-query";
import { getAreas, getCategories, getRecipe, getRecipesByAreas, getRecipesByCategory, getRendomRecipe } from "../api/Filters";
import RandomRecipeModal from "../components/RandomRecipeModal";


const Home = () => {
   
    const[searchTerm,setSearchTerm]= useState("");
    const [catagory, setCategory] = useState("");
    const [area, setArea] = useState("");
    const [randomRecipe, setRandomRecipe] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    

    const {data:categories = []}=useQuery({
    queryKey: ['categories'],
    queryFn: getCategories
    })

    const {data:areas = [],isLoading}=useQuery({
        queryKey: ['areas'],
        queryFn: getAreas
    })

    const {data:recipes = []} =useQuery({
      queryKey:["recipes",searchTerm, catagory, area],
      queryFn: async () => {
       if(searchTerm) return getRecipe(searchTerm)
       if(catagory) return getRecipesByCategory(catagory)
       if(area) return getRecipesByAreas(area)

        return getRecipe("chicken"); // Default case to fetch all recipes
      }
    })

    const handlerRandomClick = async()=>{
      const result = await getRendomRecipe();
      setRandomRecipe(result);
      setIsModalOpen(true);
    }

    const onClose = () => {
      setIsModalOpen(false);
    };
  return (
    <div className="max-w-6xl mx-auto p-4">
      <RandomRecipeModal isModalOpen={isModalOpen} onClose={onClose} recipe={randomRecipe}/>
<div className="grid md:grid-cols-3  gap-4 mb-6">
<SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
<FilterDropdown
label="Filter by Category"
options={categories}
selected={catagory}
onChange={(val)=>{ 
  setCategory(val)
  setSearchTerm(""); // Reset search term when category changes
  setArea(""); // Reset area when category changes}
  }}
/>
<FilterDropdown
label="Filter by Area"
options={areas}
selected={area}
onChange={(val)=>{ 
  setArea(val);
  setCategory("")
  setSearchTerm(""); // Reset search term when category changes
  
  }}
/>
</div>
<button onClick={handlerRandomClick} className="mb-6 bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700">
  Click me 
</button>
        
      { 
        isLoading ? (<p>Loading...</p>)
        : recipes.length === 0 ?
        (<p className="text-red-500">No recipes found</p>) 
        :(
            <div className="grid sm:grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6  ">
                {
                    recipes.map((item:any) =><RecipeCard item={item} key={item.idMeal}/> )
                }
            </div>
        )
      }
    </div>
  )
}

export default Home
