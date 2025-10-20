import { useLoaderData } from "react-router-dom";
import Category from "../Category/Category";

const Categories = () => {
  const data = useLoaderData();
  const categories = data.categories;

  return (
    <div className="mb-8">
      <h1 className="text-center text-4xl mb-8 mt-8 font-bold">Categories: {categories.length}</h1>
      <div className="grid md:grid-cols-3 gap-5 p-4">
        {categories.map((category) => (
          <Category category={category} key={category.idCategory}></Category>
        ))}
      </div>
    </div>
  );
};

export default Categories;
