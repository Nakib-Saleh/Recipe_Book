import { useLoaderData } from "react-router-dom";
import Area from "../Area/Area";

const Areas = () => {
  const data = useLoaderData();
  const areas = data.meals;

  return (
    <div className="mb-8">
      <h1 className="text-center text-4xl mb-8 mt-8 font-bold">Areas: {areas.length}</h1>
      <div className="grid md:grid-cols-3 gap-5 p-4">
        {areas.map((area, idx) => (
            <Area area={area} key={idx}></Area>
        ))}
      </div>
    </div>
  );
};

export default Areas;
