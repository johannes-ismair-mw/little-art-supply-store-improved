type ProductProps = {
  name: string;
  tags: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
};

const Product = ({
  name,
  tags,
  imageSrc,
  imageAlt,
  price,
  originalPrice,
}: ProductProps) => {
  return (
    <div className="mb-8 w-full px-4 sm:w-1/2 lg:w-1/4">
      <div className="rounded-lg bg-white p-3 shadow-lg">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="mb-4 h-64 w-full rounded-lg object-contain object-center"
        />
        <a href="#" className="mb-2 text-lg font-semibold">
          {name}
        </a>
        <p className="my-2">{tags}</p>
        <div className="mb-4 flex items-center">
          <span className="text-primary text-lg font-bold">${price}</span>
          <span className="ml-2 text-sm line-through">${originalPrice}</span>
        </div>
        <button
          className="bg-primary hover:border-primary hover:text-primary w-full cursor-pointer rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
          aria-label={`Add ${name} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export const ProductSection = () => {
  return (
    <section id="popular-products">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl font-bold">Popular products</h2>
        <div className="-mx-4 flex flex-wrap">
          <Product
            name="Oil Paint Standard"
            tags="Williamsburg"
            imageSrc="images/product1.webp"
            imageAlt="Product 1"
            price={19.99}
            originalPrice={24.99}
          />
          <Product
            name="Oil Paint Deluxe"
            tags="Winsor & Newton"
            imageSrc="images/product2.webp"
            imageAlt="Winsor & Newton"
            price={29.99}
            originalPrice={39.99}
          />
          <Product
            name="Oil Paint Premium"
            tags="Mont Marte"
            imageSrc="images/product3.jpg"
            imageAlt="Product 3"
            price={15.99}
            originalPrice={19.99}
          />
          <Product
            name="Oil Paint Mono Special"
            tags="Williamsburg"
            imageSrc="images/product4.jpg"
            imageAlt="Product 4"
            price={39.99}
            originalPrice={49.99}
          />
          <Product
            name="Oil Paint Set of 3"
            tags="Gamblin"
            imageSrc="images/product5.jpg"
            imageAlt="Product 1"
            price={19.99}
            originalPrice={24.99}
          />
          <Product
            name="Oil Paint Set of 5"
            tags="Cobra"
            imageSrc="images/product6.jpg"
            imageAlt="Product 2"
            price={29.99}
            originalPrice={39.99}
          />
          <Product
            name="Oil Paint Set of 10"
            tags="kingart"
            imageSrc="images/product7.jpg"
            imageAlt="Product 3"
            price={15.99}
            originalPrice={19.99}
          />
          <Product
            name="Oil Paint Set of 18"
            tags="Williamsburg"
            imageSrc="images/product8.jpg"
            imageAlt="Product 4"
            price={39.99}
            originalPrice={49.99}
          />
        </div>
      </div>
    </section>
  );
};
