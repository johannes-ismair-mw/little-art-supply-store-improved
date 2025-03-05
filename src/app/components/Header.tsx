'use client';

import clsx from 'clsx';
import { useState } from 'react';

export const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);

  return (
    <>
      <header>
        <div className="bg-gray-dark sticky top-0 z-50">
          <div className="container flex items-center justify-between py-4">
            <a href="index.html">
              <img
                src="assets/images/template-white-logo.png"
                alt="Logo"
                className="mr-4 h-14"
              />
            </a>

            <div className="flex lg:hidden">
              <button
                className="cursor-pointer text-white"
                onClick={() => setOpenMobileMenu(!openMobileMenu)}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>
            </div>

            <nav className="hidden justify-center md:flex-grow lg:flex">
              <ul className="flex justify-center space-x-4 text-white">
                <li>
                  <a
                    href="#"
                    className="hover:text-secondary font-semibold underline underline-offset-4"
                    aria-current="page"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary font-semibold">
                    Vernissage
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary font-semibold">
                    Imprint
                  </a>
                </li>
              </ul>
            </nav>

            <search className="hidden items-center space-x-4 lg:flex">
              <label htmlFor="search-input" className="sr-only">
                Search
              </label>
              <input
                id="search-input"
                placeholder="Search for a product..."
                className="w-full flex-1 rounded-full bg-white px-3 py-2 text-gray-700 placeholder-gray-500"
              />
              <button
                id="search-icon"
                aria-label="Search"
                className="cursor-pointer"
              >
                <img
                  src="assets/images/search-icon.svg"
                  alt=""
                  className="h-6 w-6"
                />
              </button>
            </search>
          </div>
        </div>

        <nav
          className={clsx('flex flex-col items-center lg:hidden', {
            hidden: !openMobileMenu,
          })}
        >
          <ul className="w-full border-b-2 border-b-black text-center font-bold">
            <li className="border-b-gray-line border-b-1 py-6">
              <a href="#">Home</a>
            </li>
            <li className="border-b-gray-line border-b-1 py-6">
              <a href="#">Vernissage</a>
            </li>
            <li className="py-6">
              <a href="#">Imprint</a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};
