import { BlogEntry } from './components/BlogEntry';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Product } from './components/Product';

export default function Home() {
  return (
    <>
      <Header />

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
            <BlogEntry
              title="Latest Shirt Trends for 2024"
              subtitle="Fashion Trends"
              description="Explore the hottest shirt trends of 2024. From bold prints to classNameic styles, stay ahead of the fashion curve with our expert insights."
              imageSrc="/assets/images/fashion-trends.jpg"
              imageAlt="blog"
            />
            <BlogEntry
              title="How to Style Your Shirt for Any Occasion"
              subtitle="Styling Tips"
              description="Learn how to style your shirt for different occasions, whether it's a casual day out or a formal event. Get tips from fashion experts."
              imageSrc="/assets/images/stylisng-tips.jpg"
              imageAlt="blog"
            />
            <BlogEntry
              title="Real Stories from Our Happy Customers"
              subtitle="Customer Stories"
              description="Read about the experiences of our customers. Discover how our shirts have made a difference in their lives and their personal style."
              imageSrc="/assets/images/customer-stories.jpg"
              imageAlt="blog"
            />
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

      <Footer />
    </>
  );
}
