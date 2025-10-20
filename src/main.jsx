import * as React from "react";
import * as ReactDOM from "react-dom/client";
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './Components/Root/Root.jsx'
import { loadAllAreas, loadAllCatagories, loadAllIngredients, loadAreaDishes, loadCategoryDishes, loadIngredientDishes, loadMeal, loadSearchRes, loadPopularMeals } from "./Utils/LoaderFuncs.jsx";
import Categories from "./Components/Categories/Categories.jsx";
import Meals from "./Components/Meals/Meals.jsx";
import Areas from "./Components/Areas/Areas.jsx";
import Ingredients from "./Components/Ingredients/Ingredients.jsx";
import Recipie from "./Components/Recipie/Recipe.jsx";
import Home from "./Components/Home/Home.jsx";

const router = createBrowserRouter([
  {
    path:"/",
    element:<Root></Root>,
    children:[
      {
        path:"/",
        loader: loadPopularMeals,
        element: <Home></Home>,
      },
      {
        path:"/categories",
        loader: loadAllCatagories,
        element: <Categories></Categories>,
      },
      {
        path:"/area",
        loader: loadAllAreas,
        element: <Areas></Areas>
      },
      {
        path:"/a/:area",
        loader: loadAreaDishes,
        element: <Meals></Meals>
      },

      {
        path:"/ingredients",
        loader: loadAllIngredients,
        element: <Ingredients></Ingredients>
      },
      {
        path:"/i/:ingredient",
        loader: loadIngredientDishes,
        element: <Meals></Meals>
      },
      {
        path:"/c/:category",
        loader: loadCategoryDishes,
        element:<Meals></Meals>
      },
      {
        path:"/meal/:id",
        loader:loadMeal,
        element:<Recipie></Recipie>
      },
      {
        path:"/search/:id",
        loader: loadSearchRes,
        element:<Meals></Meals>
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
