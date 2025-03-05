/* eslint-disable @next/next/no-img-element */

export type BlogEntryProps = {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export const BlogEntry = ({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
}: BlogEntryProps) => {
  return (
    <div className="flex flex-col rounded-xl bg-white p-6 shadow-lg">
      <img
        className="mb-8 w-full rounded-xl object-cover object-center"
        src={imageSrc}
        alt={imageAlt}
      />
      <h2 className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
        {subtitle}
      </h2>
      <h1 className="text-gray-dark mb-4 text-2xl leading-none font-semibold tracking-tighter lg:text-3xl">
        {title}
      </h1>
      <p className="text-gray-txt flex-grow text-base leading-relaxed font-medium">
        {description}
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
  );
};
