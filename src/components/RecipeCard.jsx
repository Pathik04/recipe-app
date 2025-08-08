import { Heart, HeartPulse, Soup } from "lucide-react";
import { useState } from "react";

const RecipeCard = ({ recipe }) => {
  const mealName = recipe?.strMeal || "Unnamed Recipe";
  const mealThumb = recipe?.strMealThumb || "/placeholder.jpg"; // Add your placeholder image path
  const cuisineType = recipe?.strArea || "N/A";
  const category = recipe?.strCategory || "Uncategorized";

  const [isFavorite, setIsFavorite] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]").some(
      (fav) => fav.strMeal === recipe.strMeal
    )
  );

  const addRecipeToFavorites = () => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const isRecipeAlreadyInFavorites = favorites.some((fav) => fav.strMeal === recipe.strMeal);

    if (isRecipeAlreadyInFavorites) {
      favorites = favorites.filter((fav) => fav.strMeal !== recipe.strMeal);
      setIsFavorite(false);
    } else {
      favorites.push(recipe);
      setIsFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
  };

  return (
    <div className='flex flex-col rounded-md bg-white overflow-hidden p-3 relative'>
      <a
        href={`https://www.youtube.com/results?search_query=${mealName} recipe`}
        target='_blank'
        className='relative h-32'
      >
        <div className='skeleton absolute inset-0' />
        <img
          src={mealThumb}
          alt={mealName}
          className='rounded-md w-full h-full object-cover cursor-pointer opacity-0 transition-opacity duration-500'
          onLoad={(e) => {
            e.currentTarget.style.opacity = 1;
            e.currentTarget.previousElementSibling.style.display = "none";
          }}
        />
        <div
          className='absolute bottom-2 left-2 bg-white rounded-full p-1 cursor-pointer flex items-center gap-1 text-sm'
        >
          <Soup size={16} /> {recipe?.strMeasure1 || "1 Serving"}
        </div>

        <div
          className='absolute top-1 right-2 bg-white rounded-full p-1 cursor-pointer'
          onClick={(e) => {
            e.preventDefault();
            addRecipeToFavorites();
          }}
        >
          {!isFavorite && <Heart size={20} className='hover:fill-red-500 hover:text-red-500' />}
          {isFavorite && <Heart size={20} className='fill-red-500 text-red-500' />}
        </div>
      </a>

      <div className='flex mt-1'>
        <p className='font-bold tracking-wide'>{mealName}</p>
      </div>
      <p className='my-2'>{cuisineType} Kitchen</p>
      <p className='my-2'>{category}</p>
    </div>
  );
};

export default RecipeCard;
