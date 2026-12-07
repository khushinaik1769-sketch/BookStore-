import React, { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Login from "./Login";

function Navbar() {
  const [theme, setTheme] = useState("light");
  const [openLogin, setOpenLogin] = useState(false);

  // Get Logged User
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const menu = [
    { name: "Home", path: "/" },
    { name: "Course", path: "/course" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <div className="navbar bg-base-100 shadow-md px-8 sticky top-0 z-50">

        {/* Logo */}
        <div className="navbar-start">
          <NavLink
            to="/"
            className="text-3xl font-bold text-pink-600"
          >
            BookStore
          </NavLink>
        </div>

        {/* Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-6 text-lg font-medium">
            {menu.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-pink-600 font-bold"
                      : "hover:text-pink-600"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end gap-4">

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="btn btn-circle btn-outline border-pink-500 text-pink-500"
          >
            {theme === "light" ? (
              <FaMoon className="text-xl" />
            ) : (
              <FaSun className="text-yellow-400 text-xl" />
            )}
          </button>

          {/* Login / Profile */}
          {user ? (
            <div className="dropdown dropdown-end">
              <label
                tabIndex={0}
                className="btn bg-black text-white"
              >
                👤 {user.name}
              </label>

              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box w-52 p-2 shadow mt-2"
              >
                <li>
                  <NavLink to="/profile">
                    Profile
                  </NavLink>
                </li>

                <li>
                  <button onClick={logout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <button
              className="btn bg-black text-white"
              onClick={() => setOpenLogin(true)}
            >
              Login
            </button>
          )}
        </div>
      </div>

      <Login
        open={openLogin}
        onClose={() => setOpenLogin(false)}
      />
    </>
  );
}

export default Navbar;