import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const Navbar = () => {
  return (
    <div>
      <nav className="bg-[#131921] text-white flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-2xl font-bold">Amazon</div>
        </div>

        {/* Search Bar */}
        <div className="flex-grow mx-4">
          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search Amazon"
              className="flex-grow p-2 text-black outline-none"
            />
            <button className="bg-[#F3A847] p-2">
              <svg
                className="w-6 h-6 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Account and Cart */}
        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <span className="text-xs">Hello, Sign in</span>
            <Link to="/account" className="font-bold">Account & Lists</Link>
          </div>
          <div className="flex items-center">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <Link to="/cart" className="ml-1 font-bold">Cart</Link>
          </div>
        </div>
      </nav>
      {/* Outlet to render child routes */}
      <Outlet />
    </div>
  );
};