/* eslint-disable @next/next/no-img-element */

export type ImprintColumnLink = {
  label: string;
  href: string;
  iconSrc?: string;
  iconAlt?: string;
};

export type ImprintColumnProps = {
  heading: string;
  links: ImprintColumnLink[];
};

export const ImprintColumn = ({ heading, links }: ImprintColumnProps) => {
  return (
    <div className="mb-8 w-full px-4 sm:w-1/6">
      <h3 className="mb-4 text-lg font-semibold">{heading}</h3>
      <ul>
        {links.map(({ label, href, iconSrc, iconAlt }) => (
          <li key={href} className="mb-2 flex items-center">
            {iconSrc && iconAlt && (
              <img
                src={iconSrc}
                alt={iconAlt}
                className="mr-2 h-4 w-4 transform transition-transform hover:scale-110"
              />
            )}
            <a href={href} className="hover:text-primary">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
