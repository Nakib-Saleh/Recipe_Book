import { useState } from "react";
import { useLoaderData } from "react-router-dom";

const Recipe = () => {
  const data = useLoaderData();
  const meal = data.meals[0];
  const {
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
    strInstructions,
    strYoutube,
  } = meal;


  const ingredients = [];
  for (let i = 1; true ; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "" || ingredient && ingredient.trim()!== null) {
      ingredients.push(`${measure} --> ${ingredient}`);
    }
    else{
        break;
    }
  }

  
  const [showFullInstructions, setShowFullInstructions] = useState(false);

  return (
    <div className="card bg-base-200 shadow-xl p-5 w-full max-w-2xl mx-auto mt-7 mb-7">
      <figure>
        <img src={strMealThumb} alt={strMeal} className="w-full rounded-xl" />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold">{strMeal}</h2>
        <p className="text-gray-400">
          {strCategory} | {strArea}
        </p>

        
        <h3 className="font-semibold mt-2">Ingredients:</h3>
        <ul className="list-disc pl-5">
          {ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        
        <h3 className="font-semibold mt-2">Instructions:</h3>
        <p className="line-clamp-5">
          {showFullInstructions
            ? strInstructions
            : strInstructions.slice(0, 200) + "..."}
        </p>
        {!showFullInstructions && (
          <button
            className="text-blue-500 mt-2"
            onClick={() => setShowFullInstructions(true)}
          >
            Read More
          </button>
        )}

        
        {strYoutube && (
          <a
            href={strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-3"
          >
            Watch Video
          </a>
        )}
      </div>
    </div>
  );
};

export default Recipe;
