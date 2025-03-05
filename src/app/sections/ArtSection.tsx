type BlogEntryProps = {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const BlogEntry = ({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
}: BlogEntryProps) => {
  return (
    <div className="flex flex-col rounded-xl bg-white p-6 shadow-lg">
      <img
        className="mb-8 h-64 w-full rounded-xl object-cover object-center"
        src={imageSrc}
        alt={imageAlt}
      />
      <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
        {subtitle}
      </p>
      <h3 className="text-gray-dark mb-4 text-2xl leading-none font-semibold tracking-tighter lg:text-3xl">
        {title}
      </h3>
      <p className="text-gray-txt flex-grow text-base leading-relaxed font-medium">
        {description}
      </p>
      <div className="mt-8">
        <a
          href="#"
          className="bg-primary hover:border-primary hover:text-primary w-full rounded-full border border-transparent px-4 py-2 font-semibold text-white hover:bg-transparent"
          aria-label={`Read more about ${title}`}
        >
          Read more
        </a>
      </div>
    </div>
  );
};

export const ArtSection = () => {
  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-5xl font-bold">
            Discover <span className="text-primary">Art</span>
          </h2>
          <p className="my-7">
            But what does art actually mean? How do we define an artist? What
            qualifies as artwork?
          </p>
        </div>
        <div className="my-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <BlogEntry
            title="Art"
            subtitle="Knowledge"
            description="Art is a diverse range of human activity, and resulting product, that involves creative or imaginative talent expressive of technical proficiency, beauty, emotional power, or conceptual ideas."
            imageSrc="/images/collage.jpg"
            imageAlt="Collage of four different artworks"
          />
          <BlogEntry
            title="Artist"
            subtitle="Knowledge"
            description="An artist is a person engaged in an activity related to creating art, practicing the arts, or demonstrating an art."
            imageSrc="/images/van-gogh.jpg"
            imageAlt="Self-portrait of Dutch Post-Impressionist painter Vincent van Gogh"
          />
          <BlogEntry
            title="Artwork"
            subtitle="Knowledge"
            description="A work of art, artwork, art piece, piece of art or art object is an artistic creation of aesthetic value."
            imageSrc="/images/starry-night.jpg"
            imageAlt="Starry Night - an oil on canvas painting by Dutch Post-Impressionist painter Vincent van Gogh"
          />
        </div>
      </div>
    </section>
  );
};
