import { Product } from './components/Product';

export default function Home() {
  return (
    <>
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
                  href="#"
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
                  href="#"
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
                <a
                  href="404.html"
                  className="hover:text-secondary font-semibold"
                >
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

      <nav
        id="mobile-menu-placeholder"
        className="mobile-menu flex hidden flex-col items-center space-y-8 lg:hidden"
      >
        <ul className="w-full">
          <li>
            <a
              href="index.html"
              className="hover:text-secondary block py-2 font-bold"
            >
              Home
            </a>
          </li>

          <li className="group relative">
            <a className="hover:text-secondary block flex cursor-pointer items-center justify-center py-2 font-bold">
              <span>Men</span>
              <span>
                <i className="fas fa-chevron-down ml-2 text-xs"></i>
              </span>
            </a>
            <ul className="mobile-dropdown-menu space-y-2">
              <li>
                <a
                  href="shop.html"
                  className="hover:text-secondary block pt-2 pb-3 font-bold"
                >
                  Shop Men
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Men item 1
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Men item 2
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Men item 3
                </a>
              </li>
            </ul>
          </li>

          <li className="group relative">
            <a className="hover:text-secondary block flex cursor-pointer items-center justify-center py-2 font-bold">
              <span>Women</span>
              <span>
                <i className="fas fa-chevron-down ml-2 text-xs"></i>
              </span>
            </a>
            <ul className="mobile-dropdown-menu space-y-2 pl-4">
              <li>
                <a
                  href="shop.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Shop Women
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Women item 1
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Women item 2
                </a>
              </li>
              <li>
                <a
                  href="single-product-page.html"
                  className="hover:text-secondary block py-2 font-bold"
                >
                  Women item 3
                </a>
              </li>
            </ul>
          </li>

          <li>
            <a
              href="shop.html"
              className="hover:text-secondary block py-2 font-bold"
            >
              Shop
            </a>
          </li>
          <li>
            <a
              href="single-product-page.html"
              className="hover:text-secondary block py-2 font-bold"
            >
              Product
            </a>
          </li>
          <li>
            <a
              href="404.html"
              className="hover:text-secondary block py-2 font-bold"
            >
              404 page
            </a>
          </li>
          <li>
            <a
              href="checkout.html"
              className="hover:text-secondary block py-2 font-bold"
            >
              Checkout
            </a>
          </li>
        </ul>
        <div className="mt-6 flex flex-col items-center space-y-2">
          <a
            href="register.html"
            className="bg-primary hover:text-primary border-primary flex inline-block min-w-[110px] items-center justify-center rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
          >
            Register
          </a>
          <a
            href="register.html"
            className="bg-primary hover:text-primary border-primary flex inline-block min-w-[110px] items-center justify-center rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
          >
            Login
          </a>
          <a
            href="register.html"
            className="bg-primary hover:text-primary border-primary flex inline-block min-w-[110px] items-center justify-center rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
          >
            Cart -&nbsp;<span>5</span>&nbsp;items
          </a>
        </div>
        <div className="top-full right-0 mt-2 w-full rounded bg-white p-2 shadow-lg">
          <input
            type="text"
            className="w-full rounded border border-gray-300 p-2"
            placeholder="Search for products..."
          />
        </div>
      </nav>

      <section id="product-slider">
        <div className="main-slider swiper-container">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <img src="assets/images/main-slider/5.jpg" alt="Product 1" />
              <div className="swiper-slide-content">
                <h2 className="mb-2 text-3xl font-bold text-white md:mb-4 md:text-7xl">
                  Women
                </h2>
                <p className="mb-4 text-white md:text-2xl">
                  Experience the best in sportswear with <br />
                  our latest collection.
                </p>
                <a
                  href="/"
                  className="bg-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:border-white hover:bg-transparent hover:text-white"
                >
                  Shop now
                </a>
              </div>
            </div>
            <div className="swiper-slide">
              <img src="assets/images/main-slider/2.png" alt="Product 2" />
              <div className="swiper-slide-content">
                <h2 className="mb-2 text-3xl font-bold text-white md:mb-4 md:text-7xl">
                  Men
                </h2>
                <p className="mb-4 text-white md:text-2xl">
                  Discover the latest trends in Men`s <br />
                  sportswear and casual fashion.
                </p>
                <a
                  href="/"
                  className="inline-block rounded-full border border-transparent bg-white px-4 py-2 font-semibold text-black hover:border-white hover:bg-transparent hover:text-white"
                >
                  Shop now
                </a>
              </div>
            </div>
            <div className="swiper-slide">
              <img src="assets/images/main-slider/4.jpg" alt="Product 3" />
              <div className="swiper-slide-content">
                <h2 className="mb-2 text-3xl font-bold text-white md:mb-4 md:text-7xl">
                  Accessories
                </h2>
                <p className="mb-4 text-white md:text-2xl">
                  Elevate your style with our latest <br />
                  sportswear collection.
                </p>
                <a
                  href="/"
                  className="bg-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:border-white hover:bg-transparent hover:text-white"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </section>

      <section id="product-banners">
        <div className="container mx-auto py-10">
          <div className="-mx-4 flex flex-wrap">
            <div className="mb-8 w-full px-4 sm:w-1/3">
              <div className="category-banner group relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="/assets/images/cat-image1.jpg"
                  alt="Category 1"
                  className="h-auto w-full"
                />
                <div className="bg-gray-light bg-opacity-50 absolute inset-0"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                  <h2 className="mb-4 text-2xl font-bold md:text-3xl">Men</h2>
                  <a
                    href="/"
                    className="bg-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:border-white hover:bg-transparent hover:text-white"
                  >
                    Shop now
                  </a>
                </div>
              </div>
            </div>
            <div className="mb-8 w-full px-4 sm:w-1/3">
              <div className="category-banner group relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="/assets/images/cat-image4.jpg"
                  alt="Category 2"
                  className="h-auto w-full"
                />
                <div className="bg-gray-light bg-opacity-50 absolute inset-0"></div>
                <div className="category-text absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white transition duration-300">
                  <h2 className="mb-4 text-2xl font-bold md:text-3xl">Women</h2>
                  <a
                    href="/"
                    className="bg-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:border-white hover:bg-transparent hover:text-white"
                  >
                    Shop now
                  </a>
                </div>
              </div>
            </div>
            <div className="mb-8 w-full px-4 sm:w-1/3">
              <div className="category-banner group relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="/assets/images/cat-image5.jpg"
                  alt="Category 3"
                  className="h-auto w-full"
                />
                <div className="bg-gray-light bg-opacity-50 absolute inset-0"></div>
                <div className="category-text absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white transition duration-300">
                  <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                    Accessories
                  </h2>
                  <a
                    href="/"
                    className="bg-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:border-white hover:bg-transparent hover:text-white"
                  >
                    Shop now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="popular-products">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-2xl font-bold">Popular products</h2>
          <div className="-mx-4 flex flex-wrap">
            <Product
              name="Summer black dress"
              tags="Women"
              imageSrc="assets/images/products/1.jpg"
              imageAlt="Product 1"
              price={19.99}
              originalPrice={24.99}
            />
            <Product
              name="Black suit"
              tags="Women"
              imageSrc="assets/images/products/2.jpg"
              imageAlt="Product 2"
              price={29.99}
              originalPrice={39.99}
            />
            <Product
              name="Black long dress"
              tags="Men"
              imageSrc="assets/images/products/3.jpg"
              imageAlt="Product 3"
              price={15.99}
              originalPrice={19.99}
            />
            <Product
              name="Black leather jacket"
              tags="Women"
              imageSrc="assets/images/products/4.jpg"
              imageAlt="Product 4"
              price={39.99}
              originalPrice={49.99}
            />
          </div>
        </div>
      </section>

      <section id="latest-products" className="py-10">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-2xl font-bold">Latest products</h2>
          <div className="-mx-4 flex flex-wrap">
            <Product
              name="Blue women's suit"
              tags="Women"
              imageSrc="assets/images/products/5.jpg"
              imageAlt="Product 1"
              price={19.99}
              originalPrice={24.99}
            />
            <Product
              name="White shirt with long sleeves"
              tags="Women"
              imageSrc="assets/images/products/6.jpg"
              imageAlt="Product 2"
              price={29.99}
              originalPrice={39.99}
            />
            <Product
              name="Yellow men's suit"
              tags="Men"
              imageSrc="assets/images/products/7.jpg"
              imageAlt="Product 3"
              price={15.99}
              originalPrice={19.99}
            />
            <Product
              name="Red dress"
              tags="Women"
              imageSrc="assets/images/products/8.jpg"
              imageAlt="Product 4"
              price={39.99}
              originalPrice={49.99}
            />
          </div>
        </div>
      </section>

      <section id="banner" className="relative my-16">
        <div
          className="relative container mx-auto rounded-lg bg-cover bg-center px-4 py-20"
          style={{ backgroundImage: "url('assets/images/banner1.jpg')" }}
        >
          <div className="absolute inset-0 rounded-lg bg-black opacity-40"></div>
          <div className="relative flex h-full flex-col items-center justify-center py-20 text-center text-white">
            <h2 className="mb-4 text-4xl font-bold">Welcome to Our Shop</h2>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-primary hover:text-primary hover:border-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
              >
                Shop Now
              </a>
              <a
                href="#"
                className="bg-primary hover:text-primary hover:border-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
              >
                New Arrivals
              </a>
              <a
                href="#"
                className="bg-primary hover:text-primary hover:border-primary inline-block rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
              >
                Sale
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mb-12 text-center lg:mb-20">
          <h2 className="mb-4 text-5xl font-bold">
            Discover <span className="text-primary">Our</span> Blog
          </h2>
          <p className="my-7">
            Stay updated with the latest trends, tips, and stories in the world
            of fashion
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-7xl items-center px-5 py-12 md:px-12 lg:px-24">
          <div className="mx-auto grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="flex flex-col rounded-xl bg-white p-6 shadow-lg">
              <img
                className="mb-8 w-full rounded-xl object-cover object-center"
                src="/assets/images/fashion-trends.jpg"
                alt="blog"
              />
              <h2 className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                Fashion Trends
              </h2>
              <h1 className="text-gray-dark mb-4 text-2xl leading-none font-semibold tracking-tighter lg:text-3xl">
                Latest Shirt Trends for 2024
              </h1>
              <p className="text-gray-txt flex-grow text-base leading-relaxed font-medium">
                Explore the hottest shirt trends of 2024. From bold prints to
                classNameic styles, stay ahead of the fashion curve with our
                expert insights.
              </p>
              <div className="mt-8">
                <a
                  href="#"
                  className="bg-primary hover:border-primary hover:text-primary w-full rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
                >
                  Read more
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-white p-6 shadow-lg">
              <img
                className="mb-8 w-full rounded-xl object-cover object-center"
                src="/assets/images/stylisng-tips.jpg"
                alt="blog"
              />
              <h2 className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                Styling Tips
              </h2>
              <h1 className="text-gray-dark mb-4 text-2xl leading-none font-semibold tracking-tighter lg:text-3xl">
                How to Style Your Shirt for Any Occasion
              </h1>
              <p className="text-gray-txt flex-grow text-base leading-relaxed font-medium">
                Learn how to style your shirt for different occasions, whether
                it's a casual day out or a formal event. Get tips from fashion
                experts.
              </p>
              <div className="mt-8">
                <a
                  href="#"
                  className="bg-primary hover:border-primary hover:text-primary w-full rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
                >
                  Read more
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-white p-6 shadow-lg">
              <img
                className="mb-8 w-full rounded-xl object-cover object-center"
                src="/assets/images/customer-stories.jpg"
                alt="blog"
              />
              <h2 className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                Customer Stories
              </h2>
              <h1 className="text-gray-dark mb-4 text-2xl leading-none font-semibold tracking-tighter lg:text-3xl">
                Real Stories from Our Happy Customers
              </h1>
              <p className="text-gray-txt flex-grow text-base leading-relaxed font-medium">
                Read about the experiences of our customers. Discover how our
                shirts have made a difference in their lives and their personal
                style.
              </p>
              <div className="mt-8">
                <a
                  href="#"
                  className="bg-primary hover:border-primary hover:text-primary w-full rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
                >
                  Read more
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="subscribe"
        className="border-gray-line border-t bg-white py-6 lg:py-24"
      >
        <div className="container mx-auto">
          <div className="flex flex-col items-center rounded-lg p-4 sm:p-0">
            <div className="mb-8">
              <h2 className="text-center text-xl font-bold sm:text-2xl lg:text-left lg:text-3xl">
                Join our newsletter and{' '}
                <span className="text-primary">get $50 discount</span> for your
                first order
              </h2>
            </div>
            <div className="flex w-96 flex-col items-center">
              <form className="flex w-full gap-2">
                <input
                  placeholder="Enter your email address"
                  className="focus:border-primary focus:ring-primary w-full flex-1 rounded-full border border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-500 focus:ring-2 focus:outline-none"
                />
                <button className="bg-primary border-primary hover:border-primary hover:text-primary rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-gray-line border-t">
        <div className="container mx-auto px-4 py-10">
          <div className="-mx-4 flex flex-wrap">
            <div className="mb-8 w-full px-4 sm:w-1/6">
              <h3 className="mb-4 text-lg font-semibold">Shop</h3>
              <ul>
                <li>
                  <a href="/shop.html" className="hover:text-primary">
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="/single-product-page.html"
                    className="hover:text-primary"
                  >
                    Women
                  </a>
                </li>
                <li>
                  <a href="/shop.html" className="hover:text-primary">
                    Men
                  </a>
                </li>
                <li>
                  <a
                    href="/single-product-page.html"
                    className="hover:text-primary"
                  >
                    Shoes
                  </a>
                </li>
                <li>
                  <a
                    href="/single-product-page.html"
                    className="hover:text-primary"
                  >
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8 w-full px-4 sm:w-1/6">
              <h3 className="mb-4 text-lg font-semibold">Pages</h3>
              <ul>
                <li>
                  <a href="/shop.html" className="hover:text-primary">
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="/single-product-page.html"
                    className="hover:text-primary"
                  >
                    Product
                  </a>
                </li>
                <li>
                  <a href="/checkout.html" className="hover:text-primary">
                    Checkout
                  </a>
                </li>
                <li>
                  <a href="/404.html" className="hover:text-primary">
                    404
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8 w-full px-4 sm:w-1/6">
              <h3 className="mb-4 text-lg font-semibold">Account</h3>
              <ul>
                <li>
                  <a href="/cart.html" className="hover:text-primary">
                    Cart
                  </a>
                </li>
                <li>
                  <a href="/register.html" className="hover:text-primary">
                    Registration
                  </a>
                </li>
                <li>
                  <a href="/register.html" className="hover:text-primary">
                    Login
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8 w-full px-4 sm:w-1/6">
              <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
              <ul>
                <li className="mb-2 flex items-center">
                  <img
                    src="/assets/images/social_icons/facebook.svg"
                    alt="Facebook"
                    className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
                  />
                  <a href="#" className="hover:text-primary">
                    Facebook
                  </a>
                </li>
                <li className="mb-2 flex items-center">
                  <img
                    src="/assets/images/social_icons/twitter.svg"
                    alt="Twitter"
                    className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
                  />
                  <a href="#" className="hover:text-primary">
                    Twitter
                  </a>
                </li>
                <li className="mb-2 flex items-center">
                  <img
                    src="/assets/images/social_icons/instagram.svg"
                    alt="Instagram"
                    className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
                  />
                  <a href="#" className="hover:text-primary">
                    Instagram
                  </a>
                </li>
                <li className="mb-2 flex items-center">
                  <img
                    src="/assets/images/social_icons/pinterest.svg"
                    alt="Instagram"
                    className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
                  />
                  <a href="#" className="hover:text-primary">
                    Pinterest
                  </a>
                </li>
                <li className="mb-2 flex items-center">
                  <img
                    src="/assets/images/social_icons/youtube.svg"
                    alt="Instagram"
                    className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
                  />
                  <a href="#" className="hover:text-primary">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8 w-full px-4 sm:w-2/6">
              <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
              <p>
                <img
                  src="assets/images/template-logo.png"
                  alt="Logo"
                  className="mb-4 h-[60px]"
                />
              </p>
              <p>123 Street Name, Paris, France</p>
              <p className="my-4 text-xl font-bold">Phone: (123) 456-7890</p>
              <a href="mailto:info@company.com" className="underline">
                Email: info@company.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-gray-line border-t py-6">
          <div className="container mx-auto flex flex-wrap items-center justify-between px-4">
            <div className="mb-4 w-full text-center lg:mb-0 lg:w-3/4 lg:text-left">
              <p className="mb-2 font-bold">
                &copy; 2024 Your Company. All rights reserved.
              </p>
              <ul className="mb-4 flex justify-center space-x-4 lg:mb-0 lg:justify-start">
                <li>
                  <a href="#" className="hover:text-primary">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    FAQ
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-sm">
                Your shop's description goes here. This is a brief introduction
                to your shop and what you offer.
              </p>
            </div>
            <div className="w-full text-center lg:w-1/4 lg:text-right">
              <img
                src="/assets/images/social_icons/paypal.svg"
                alt="PayPal"
                className="mr-2 inline-block h-8"
              />
              <img
                src="/assets/images/social_icons/stripe.svg"
                alt="Stripe"
                className="mr-2 inline-block h-8"
              />
              <img
                src="/assets/images/social_icons/visa.svg"
                alt="Visa"
                className="inline-block h-8"
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
