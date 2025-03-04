export default function Home() {
  return (
    <div>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to Main Content
      </a>
      <a href="#contact-form" className="sr-only focus:not-sr-only">
        Skip to Contact Form
      </a>

      <header role="banner" className="bg-gray-800 p-4 text-white">
        <h1 className="text-3xl">Musical Merch Shop</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <a href="#shop" className="hover:underline">
                Shop
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main-content" role="main" className="p-6">
        <section aria-labelledby="merch-title">
          <h2 id="merch-title" className="mb-4 text-2xl font-semibold">
            Our Merchandise
          </h2>

          <div className="space-y-6">
            <div className="mb-4 flex items-center space-x-4">
              <img
                src="shirt.jpg"
                alt="Shirt with Hamilton logo"
                className="h-auto w-32"
              />
              <div>
                <h3 className="text-xl font-medium">Hamilton Shirt</h3>
                <label htmlFor="color" className="mt-1 block text-sm">
                  Select a color:
                </label>
                <select
                  id="color"
                  name="color"
                  className="rounded-md border px-2 py-1"
                >
                  <option value="black">Black</option>
                  <option value="white">White</option>
                  <option value="blue">Blue</option>
                </select>
                <button
                  aria-label="Add to cart"
                  className="mt-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="mb-4 flex items-center space-x-4">
              <img
                src="mug.jpg"
                alt="Les Misérables mug"
                className="h-auto w-32"
              />
              <div>
                <h3 className="text-xl font-medium">Les Misérables Mug</h3>
                <label htmlFor="color" className="mt-1 block text-sm">
                  Select a color:
                </label>
                <select
                  id="color"
                  name="color"
                  className="rounded-md border px-2 py-1"
                >
                  <option value="red">Red</option>
                  <option value="black">Black</option>
                  <option value="green">Green</option>
                </select>
                <button
                  aria-label="Add to cart"
                  className="mt-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              className="accordion w-full bg-gray-200 px-4 py-2 text-left text-black"
              aria-expanded="false"
              aria-controls="offer1"
            >
              Special Offers
            </button>
            <div
              className="accordion-content bg-gray-300 px-4 py-2"
              id="offer1"
              aria-labelledby="offer1"
            >
              <p>Get 10% off all Hamilton-related merchandise!</p>
            </div>
          </div>
        </section>

        <section
          id="contact-form"
          aria-labelledby="contact-title"
          className="mt-12"
        >
          <h2 id="contact-title" className="text-2xl font-semibold">
            Contact Us
          </h2>

          <form className="mt-4 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm">
                Name:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-md border px-4 py-2"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm">
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full rounded-md border px-4 py-2"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm">
                Message:
              </label>
              <textarea
                id="message"
                name="message"
                required
                className="w-full rounded-md border px-4 py-2"
              ></textarea>
            </div>

            <button
              type="submit"
              className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </section>
      </main>

      <footer role="contentinfo" className="mt-12 bg-gray-800 p-4 text-white">
        <p className="text-center">&copy; 2025 Musical Merch Shop</p>
      </footer>
    </div>
  );
}
