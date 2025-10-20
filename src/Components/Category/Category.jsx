import { Link } from "react-router-dom";

const Category = ({ category }) => {
  const { strCategory, strCategoryThumb, strCategoryDescription } = category;
  return (
    <div>
      <div className="card bg-base-200 w-1/1 shadow-xl">
        <figure>
          <img src={strCategoryThumb} alt={strCategory} />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold">{strCategory}</h2>
          <p className="line-clamp-5">{strCategoryDescription}</p>
          <div className="justify-end mt-4">
            <div className="flex justify-between items-center">
              <button className="btn btn-primary">See More</button>
              <Link to={`/c/${strCategory}`}><button className="btn btn-primary">See Dishes</button></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
