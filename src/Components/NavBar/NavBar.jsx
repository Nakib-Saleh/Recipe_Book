import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  let [search, setSearch] = useState(null);

  const navigate = useNavigate();

  let handleSubmit = (e) =>{
    e.preventDefault();
    setSearch(e.target.search.value);

    if(search){
      navigate(`/search/${search}`);
    }
  }
  return (
    <div>
      <div className="navbar bg-base-200 rounded-xl">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to={`/`}>Home</NavLink>
              </li>
              <li>
                <NavLink to={`/categories`}>Categories</NavLink>
              </li>
              <li>
                <NavLink to={`/area`}>Area</NavLink>
              </li>
              <li>
                <NavLink to={`/ingredients`}>Ingredients</NavLink>
              </li>
              {/* <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li> */}
            </ul>
          </div>
          <NavLink to="/" className="btn btn-ghost text-xl">MealDB Recipe Book</NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-lg">
            <li>
              <NavLink to={`/`}>Home</NavLink>
            </li>
            <li>
              <NavLink to={`/categories`}>Categories</NavLink>
            </li>
            <li>
              <NavLink to={`/area`}>Area</NavLink>
            </li>
            <li>
              <NavLink to={`/ingredients`}>Ingredients</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-24 md:w-auto"
              name="search"
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
