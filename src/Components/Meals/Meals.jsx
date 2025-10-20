import { useLoaderData } from "react-router-dom";
import Meal from "../Meal/Meal";

const Meals = () => {
  let data = useLoaderData();
  const meals = data.meals;

  return (
    <div>
      {meals ? (
        <div>
          <div className="mb-8">
            <h1 className="text-center text-4xl mb-8 mt-8 font-bold">
              Meals: {meals.length}
            </h1>
            <div className="grid md:grid-cols-3 gap-5 p-4">
              {meals.map((meal) => (
                <Meal meal={meal} key={meal.idMeal}></Meal>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h1 className="text-center text-4xl mb-8 mt-8 font-bold">No Meals Found</h1>
        </div>
      )}
    </div>
  );
};

export default Meals;
