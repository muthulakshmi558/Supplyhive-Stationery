// components/Navbar.jsx
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Logo from "../assets/images/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo + Brand */}
        <div className="flex items-center space-x-2">
          <Link to="/">
            <img
              src={Logo}
              alt="Supplyhive Logo"
              className="h-10 w-10 rounded-full"
            />
          </Link>
          <h1 className="text-xl font-bold text-black">Supplyhive</h1>
        </div>

        {/* Desktop Menu Links */}
        <ul className="hidden md:flex space-x-6 font-medium text-black">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "text-[#097AFA]" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) => (isActive ? "text-[#097AFA]" : "")}
            >
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li>
            <NavLink to="/login">Login/Register</NavLink>
          </li>
        </ul>

        {/* Search bar */}
        <div className="hidden md:flex items-center bg-[#097AFA] text-white px-4 py-2 rounded-full w-72">
          <input
            type="text"
            placeholder="Search for Stationery"
            className="bg-transparent outline-none w-full text-white placeholder-white"
          />
          <MagnifyingGlassIcon className="w-5 h-5" />
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4 ml-4 relative">
          <Link to="/cart">
            <ShoppingCartIcon className="w-6 h-6 cursor-pointer" />
          </Link>

{/* User Dropdown */}
<div className="relative group">
  <UserIcon className="w-6 h-6 cursor-pointer" />

  {/* Dropdown Menu */}
  <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 hidden group-hover:block z-50">
    <Link
      to="/my-orders"
      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
    >
      My Orders
    </Link>
    <Link
      to="/track-order"
      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
    >
      Track Order
    </Link>
  </div>
</div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-4">
          <NavLink
            to="/"
            className="block text-black"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className="block text-black"
            onClick={() => setIsMenuOpen(false)}
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            className="block text-black"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact"
            className="block text-black"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </NavLink>
          <NavLink
            to="/login"
            className="block text-black"
            onClick={() => setIsMenuOpen(false)}
          >
            Login/Register
          </NavLink>
          <div className="flex items-center bg-[#097AFA] text-white px-4 py-2 rounded-full mt-2">
            <input
              type="text"
              placeholder="Search for Stationery"
              className="bg-transparent outline-none w-full text-white placeholder-white"
            />
            <MagnifyingGlassIcon className="w-5 h-5" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
