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
        <div className="colors">
          {(colors ?? []).map((color, index) => (
            <label
              key={color}
              htmlFor={`${name}-${color}`}
              className={clsx('radio-container', color)}
            >
              <input
                id={`${name}-${color}`}
                type="radio"
                value={index}
                name={`${name}-color`}
              />
              <span className="checkmark" aria-hidden="true" />
              <span className="color-label">{color}</span>
            </label>
          ))}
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

        <div className="mb-4 flex items-center gap-4">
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

        <div className="-mx-4 flex flex-wrap">
          {filteredProducts.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};
