import { useLoaderData } from "react-router-dom";
import Ingredient from "../Ingredient/Ingredient";

const Ingredients = () => {
    const data = useLoaderData();
    const ingredients = data.meals;
  
    return (
      <div className="mb-8">
        <h1 className="text-center text-4xl mb-8 mt-8 font-bold">Ingredients {ingredients.length}</h1>
        <div className="grid md:grid-cols-3 gap-5 p-4">
          {ingredients.map((ingredient) => (
            <Ingredient ingredient={ingredient} key={ingredient.Ingredient}></Ingredient>
          ))}
        </div>
      </div>
    );
  };

export default Ingredients;