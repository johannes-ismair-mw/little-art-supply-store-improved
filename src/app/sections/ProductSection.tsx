'use client';

import { Product, products } from '../../data/products';
import clsx from 'clsx';
import { useState } from 'react';

const ProductCard = ({
  name,
  tags,
  imageSrc,
  imageAlt,
  price,
  originalPrice,
  colors,
}: Product) => {
  return (
    <div className="flex w-full flex-col rounded-lg bg-white p-3 shadow-lg">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="mb-4 h-64 w-full rounded-lg object-contain object-center"
      />
      <h3 className="mb-2 text-lg font-semibold">{name}</h3>
      <p className="my-2">{tags}</p>
      <div className="mb-4 flex items-center">
        <span className="text-primary text-lg font-bold">${price}</span>
        <span className="ml-2 text-sm line-through">${originalPrice}</span>
      </div>
      {colors && (
        <div className="mb-6 flex justify-center gap-4">
          {colors.map((color) => (
            <label
              key={color}
              htmlFor={`${name}-${color}`}
              className={clsx(
                'radio-container',
                'relative block h-6 w-6 rounded border-2',
                {
                  'bg-vibrant-red': color === 'red',
                  'bg-vibrant-green': color === 'green',
                  'bg-vibrant-blue': color === 'blue',
                  'bg-vibrant-yellow': color === 'yellow',
                  'bg-vibrant-pink': color === 'pink',
                  'bg-vibrant-purple': color === 'purple',
                  'bg-vibrant-turquoise': color === 'turquoise',
                }
              )}
            >
              <input
                id={`${name}-${color}`}
                type="radio"
                value={color}
                name={`${name}-color`}
                className="peer absolute top-[-2px] left-[-2px] m-0 h-6 w-6 cursor-pointer opacity-0"
              />
              <span
                className={clsx(
                  'after:absolute after:left-[6px] after:hidden after:h-4 after:w-2 after:rotate-[35deg] after:border-r-2 after:border-b-2 peer-checked:after:block',
                  ['yellow', 'pink', 'turquoise'].includes(color)
                    ? 'after:border-black'
                    : 'after:border-white'
                )}
              />
              <span className="color-label bg-gray-line before:border-b-gray-line absolute top-6 left-1/2 inline-block translate-x-[-50%] rounded px-2 py-1 opacity-0 peer-focus:opacity-100 before:absolute before:top-[-5px] before:left-[50%] before:block before:translate-x-[-50%] before:border-6 before:border-t-0 before:border-transparent">
                {color}
              </span>
            </label>
          ))}
        </div>
      )}
      <div className="flex-grow" />
      <button
        className="bg-primary hover:border-primary hover:text-primary w-full cursor-pointer self-end rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
        aria-label={`Add ${name} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
};

type ToggleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isPressed?: boolean;
};

const ToggleButton = ({ children, isPressed, onClick }: ToggleButtonProps) => {
  return (
    <button
      onClick={onClick}
      aria-pressed={isPressed}
      className={clsx(
        'cursor-pointer rounded-full border px-4 py-2 font-semibold',
        {
          'border-primary text-primary bg-transparent': !isPressed,
          'bg-primary border-transparent text-white': isPressed,
        }
      )}
    >
      {children} {isPressed && '✕'}
    </button>
  );
};

export const ProductSection = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter]
    );
  };

  const filters = [
    'Acrylic Paints',
    'Oil Paints',
    'Water Colors',
    'Spray Cans',
  ];

  const filteredProducts = products.filter(
    (product) =>
      activeFilters.length === 0 || activeFilters.includes(product.category)
  );

  return (
    <section id="popular-products">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-2xl font-bold" role="status">
          {activeFilters.length === 0 ? 'Popular' : filteredProducts.length}{' '}
          Products
        </h2>

        <div className="mb-4 flex flex-wrap items-center gap-4">
          {filters.map((filter) => (
            <ToggleButton
              key={filter}
              onClick={() => toggleFilter(filter)}
              isPressed={activeFilters.includes(filter)}
            >
              {filter}
            </ToggleButton>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};
