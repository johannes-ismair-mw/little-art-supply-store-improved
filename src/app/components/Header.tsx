/* eslint-disable @next/next/no-img-element */

export const Header = () => {
  return (
    <header className="bg-gray-dark sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4">
        <a href="index.html" className="flex items-center">
          <div>
            <img
              src="assets/images/template-white-logo.png"
              alt="Logo"
              className="mr-4 h-14 w-auto"
            />
          </div>
        </a>

        <div className="flex lg:hidden">
          <button id="hamburger" className="text-white focus:outline-none">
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
              ></path>
            </svg>
          </button>
        </div>

        <nav className="hidden justify-center md:flex-grow lg:flex">
          <ul className="flex justify-center space-x-4 text-white">
            <li>
              <a
                href="index.html"
                className="hover:text-secondary font-semibold"
              >
                Home
              </a>
            </li>

            <li className="group relative">
              <a
                href="shop.html"
                className="hover:text-secondary flex items-center font-semibold"
              >
                Men
                <i className="fas fa-chevron-down ml-1 text-xs"></i>
              </a>
              <ul className="absolute left-0 mt-1 space-y-2 rounded bg-white p-2 text-black shadow-lg">
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Men Item 1
                  </a>
                </li>
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Men Item 2
                  </a>
                </li>
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Men Item 3
                  </a>
                </li>
              </ul>
            </li>

            <li className="group relative">
              <a
                href="shop.html"
                className="hover:text-secondary flex items-center font-semibold"
              >
                Women
                <i className="fas fa-chevron-down ml-1 text-xs"></i>
              </a>
              <ul className="absolute left-0 mt-1 space-y-2 rounded bg-white p-2 text-black shadow-lg">
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Women Item 1
                  </a>
                </li>
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Women Item 2
                  </a>
                </li>
                <li>
                  <a
                    href="shop.html"
                    className="hover:bg-primary block min-w-40 rounded px-4 py-2 hover:text-white"
                  >
                    Women Item 3
                  </a>
                </li>
              </ul>
            </li>

            <li>
              <a
                href="shop.html"
                className="hover:text-secondary font-semibold"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="single-product-page.html"
                className="hover:text-secondary font-semibold"
              >
                Product
              </a>
            </li>
            <li>
              <a href="404.html" className="hover:text-secondary font-semibold">
                404 page
              </a>
            </li>
            <li>
              <a
                href="checkout.html"
                className="hover:text-secondary font-semibold"
              >
                Checkout
              </a>
            </li>
          </ul>
        </nav>

        <div className="relative hidden items-center space-x-4 lg:flex">
          <a
            href="register.html"
            className="bg-primary border-primary hover:text-primary inline-block rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
          >
            Register
          </a>
          <a
            href="register.html"
            className="bg-primary border-primary hover:text-primary inline-block rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
          >
            Login
          </a>
          <div className="group cart-wrapper relative">
            <a href="/cart.html">
              <img
                src="assets/images/cart-shopping.svg"
                alt="Cart"
                className="h-6 w-6 group-hover:scale-120"
              />
            </a>
            <div className="absolute right-0 mt-1 hidden w-80 rounded bg-white p-4 shadow-lg group-hover:block">
              <div className="space-y-4">
                <div className="border-gray-line flex items-center justify-between border-b pb-4">
                  <div className="flex items-center">
                    <img
                      src="/assets/images/single-product/1.jpg"
                      alt="Product"
                      className="mr-2 h-12 w-12 rounded object-cover"
                    />
                    <div>
                      <p className="font-semibold">Summer black dress</p>
                      <p className="text-sm">Quantity: 1</p>
                    </div>
                  </div>
                  <p className="font-semibold">$25.00</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img
                      src="/assets/images/single-product/2.jpg"
                      alt="Product"
                      className="mr-2 h-12 w-12 rounded object-cover"
                    />
                    <div>
                      <p className="font-semibold">Black suit</p>
                      <p className="text-sm">Quantity: 1</p>
                    </div>
                  </div>
                  <p className="font-semibold">$125.00</p>
                </div>
              </div>
              <a
                href="/cart.html"
                className="border-primary bg-primary hover:text-primary mt-4 block rounded-full border py-2 text-center font-semibold text-white hover:bg-transparent"
              >
                Go to Cart
              </a>
            </div>
          </div>
          <a
            id="search-icon"
            href="javascript:void(0);"
            className="hover:text-secondary group text-white"
          >
            <img
              src="assets/images/search-icon.svg"
              alt="Search"
              className="h-6 w-6 transform transition-transform group-hover:scale-120"
            />
          </a>
          <div
            id="search-field"
            className="absolute top-full right-0 mt-2 hidden w-full rounded bg-white p-2 shadow-lg"
          >
            <input
              type="text"
              className="w-full rounded border border-gray-300 p-2"
              placeholder="Search for products..."
            />
          </div>
        </div>
      </div>
    </header>
  );
};
