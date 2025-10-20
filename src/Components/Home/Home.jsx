import { useLoaderData } from "react-router-dom";
import Meal from "../Meal/Meal";

const Home = () => {
  const data = useLoaderData();
  const meals = data.meals;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold mb-5">Welcome to MealDB Recipe Book</h1>
            <p className="text-xl mb-5">
              Discover amazing recipes from around the world. Find your next favorite dish!
            </p>
            <div className="stats shadow bg-base-100 text-base-content rounded-lg">
              <div className="stat">
                <div className="stat-title">Total Recipes</div>
                <div className="stat-value text-primary">1000+</div>
              </div>
              <div className="stat">
                <div className="stat-title">Categories</div>
                <div className="stat-value text-secondary">15+</div>
              </div>
              <div className="stat">
                <div className="stat-title">Countries</div>
                <div className="stat-value text-accent">25+</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Dishes Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Latest & Popular Dishes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our collection of trending and popular recipes from around the world. 
            These dishes are handpicked to inspire your culinary journey.
          </p>
        </div>

        {meals ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <Meal meal={meal} key={meal.idMeal} />
            ))}
          </div>
        ) : (
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">No Popular Meals Found</h3>
            <p className="text-gray-600">We are having trouble loading the popular dishes. Please try again later.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold mb-4">Want to Explore More?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/categories" className="btn btn-primary btn-lg">
              Browse Categories
            </a>
            <a href="/area" className="btn btn-secondary btn-lg">
              Explore by Region
            </a>
            <a href="/ingredients" className="btn btn-accent btn-lg">
              Search by Ingredients
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
