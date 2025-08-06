import  { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;
  [key: string]: string | null;
}

const ViewRecipe = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        setRecipe(data.meals[0]);
      } catch (err) {
        console.error('Error fetching recipe:', err);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id]);

  if (!recipe) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    );
  }

  // Ingredients and Measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50 px-6 py-12">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-3xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {recipe.strMeal}
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full md:w-1/2 rounded-xl shadow-md object-cover"
          />
          <div className="flex-1">
            <p className="text-lg text-gray-700">
              <strong>Category:</strong> {recipe.strCategory}
            </p>
            <p className="text-lg text-gray-700">
              <strong>Origin:</strong> {recipe.strArea}
            </p>
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2 text-purple-700">
                🧂 Ingredients:
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 Instructions</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {recipe.strInstructions}
          </p>
        </div>

        {recipe.strYoutube && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🎥 Watch Tutorial</h2>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="w-full rounded-xl shadow-lg"
                src={`https://www.youtube.com/embed/${recipe.strYoutube.split('v=')[1]}`}
                title="YouTube video player"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ViewRecipe;
