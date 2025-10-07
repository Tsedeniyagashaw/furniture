import { Check, Info, Armchair, Search, ShoppingCart, Heart, User, Menu } from "lucide-react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <header className="w-full font-inter">
  
      <div className="bg-yellow-800 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-[45px] px-4 md:px-8">
          <p className="flex items-center gap-2 text-sm">
            <Check size={16} /> Free on all orders over $300
          </p>

          <div className="flex items-center gap-5">
            <select
              defaultValue="eng"
              className="bg-transparent border border-yellow-800 rounded px-2 py-1 text-sm capitalize cursor-pointer"
            >
              <option>Eng</option>
              <option>Amharic</option>
            </select>

            <Link className="text-sm hover:underline">FAQ</Link>
            <Link className="text-sm flex items-center gap-1 hover:underline">
              <Info size={16} /> Need help
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center h-[84px] px-4 md:px-8">
     
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl md:text-3xl font-semibold text-yellow-800"
          >
            <Armchair size="2rem" /> Comfort
          </Link>
          <form className="relative w-full max-w-md mx-auto hidden md:block">
            <input
              type="text"
              placeholder="Search here..."
              className="w-full h-[44px] rounded-lg pl-4 pr-10 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-800"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-800"
            >
              <Search size="22px" />
            </button>
          </form>
          <div className="flex items-center justify-end gap-5">
            <button className="relative flex items-center gap-1 text-sm capitalize">
              <ShoppingCart />
              <span>Cart</span>
              <span className="absolute -top-2 -right-3 bg-yellow-800 text-white text-xs rounded-full px-1">
                2
              </span>
            </button>

            <button>
              <Heart className="hover:text-yellow-800" />
            </button>

            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="flex items-center gap-1 cursor-pointer">
                <User />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-white rounded-md shadow-md w-40 p-2 text-sm"
              >
                <li>
                  <Link>Account</Link>
                </li>
                <li>
                  <Link>Logout</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border-b border-yellow-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between h-[70px] px-4 md:px-8">
          <div className="flex items-center gap-6">
       
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="flex items-center gap-2 text-sm md:text-base font-medium text-yellow-800 capitalize cursor-pointer border px-3 py-2 rounded-md hover:bg-yellow-300"
              >
                <Menu /> All categories
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-white rounded-md shadow-md w-44 p-2 text-sm"
              >
                <li><a>Chair</a></li>
                <li><a>Table</a></li>
                <li><a>Shirt</a></li>
                <li><a>T-shirt</a></li>
              </ul>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `text-sm font-medium capitalize transition ${
                    isActive ? "text-yellow-800" : "text-gray-800 hover:text-yellow-600"
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink className="text-sm text-gray-800 font-medium capitalize hover:text-yellow-600">
                Shop
              </NavLink>
              <NavLink className="text-sm text-gray-800 font-medium capitalize hover:text-yellow-600">
                Products
              </NavLink>
              <NavLink className="text-sm text-gray-800 font-medium capitalize hover:text-yellow-600">
                Pages
              </NavLink>
              <NavLink className="text-sm text-gray-800 font-medium capitalize hover:text-yellow-600">
                About
              </NavLink>
            </nav>
          </div>
          <p className="text-sm text-yellow-700 font-medium capitalize mt-2 md:mt-0">
            Contact: <span className="font-semibold">(+251) 904-08273</span>
          </p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
