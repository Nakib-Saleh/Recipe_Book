import { Link } from "react-router-dom";

const Area = ({area}) => {
    const {strArea}= area;
  return (
    <div>
      <div className="card bg-base-100  shadow-xl">
        <div className="card-body">
          <h2 className="card-title">{strArea}</h2>
          <div className="card-actions justify-end">
            <Link to={`/a/${strArea}`}><button className="btn btn-primary">See All Dishes</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Area;
