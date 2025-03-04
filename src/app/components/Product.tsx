/* eslint-disable @next/next/no-img-element */

export type ProductProps = {
  name: string;
  tags: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
};

export const Product = ({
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
          className="mb-4 w-full rounded-lg object-cover"
        />
        <a href="#" className="mb-2 text-lg font-semibold">
          {name}
        </a>
        <p className="my-2">{tags}</p>
        <div className="mb-4 flex items-center">
          <span className="text-primary text-lg font-bold">${price}</span>
          <span className="ml-2 text-sm line-through">${originalPrice}</span>
        </div>
        <button className="bg-primary hover:border-primary hover:text-primary w-full rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent">
          Add to Cart
        </button>
      </div>
    </div>
  );
};
