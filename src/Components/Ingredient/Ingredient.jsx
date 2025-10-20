import { Link } from "react-router-dom";

const Ingredient =({ ingredient }) => {
    const { strIngredient,  strDescription } = ingredient;
    return (
      <div>
        <div className="card bg-base-200 w-1/1 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-3xl font-bold">{strIngredient}</h2>
            <p className="line-clamp-5">{strDescription}</p>
            <div className="justify-end mt-4">
              <div className="flex justify-between items-center">
                <button className="btn btn-primary">See More</button>
                <Link to={`/i/${strIngredient}`}><button className="btn btn-primary">See Dishes</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default Ingredient;