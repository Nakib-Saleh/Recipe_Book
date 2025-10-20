import { Link } from "react-router-dom";

const Meal = ({ meal }) => {
    const { strMeal, strMealThumb, idMeal } = meal;
    return (
      <div>
        <div className="card bg-base-200 w-1/1 shadow-xl">
          <figure>
            <img src={strMealThumb} alt={strMeal} />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-3xl font-bold">{strMeal}</h2>
            <div className="justify-end mt-4">
              <div className="flex justify-between items-center">
                <Link to={`/meal/${idMeal}`}><button className="btn btn-primary">See More</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default Meal;