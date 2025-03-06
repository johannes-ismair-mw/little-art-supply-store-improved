type FooterColumnLink = {
  label: string;
  href: string;
  iconSrc?: string;
};

type FooterColumnProps = {
  heading: string;
  links: FooterColumnLink[];
};

const FooterColumn = ({ heading, links }: FooterColumnProps) => {
  return (
    <div className="mb-8 w-full px-4 sm:w-1/5">
      <h3 className="mb-4 text-lg font-semibold">{heading}</h3>
      <ul>
        {links.map(({ label, href, iconSrc }) => (
          <li key={href} className="mb-2 flex items-center">
            {iconSrc && (
              <img
                src={iconSrc}
                alt=""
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

export const Footer = () => {
  return (
    <footer className="border-gray-line border-t">
      <div className="container mx-auto px-4 py-10">
        <div className="-mx-4 flex flex-wrap">
          <FooterColumn
            heading="Shop"
            links={[
              { label: 'Shop', href: '#shop' },
              { label: 'Colors', href: '#colors' },
              { label: 'Canvas', href: '#canvas' },
              { label: 'Accessories', href: '#accessories' },
            ]}
          />
          <FooterColumn
            heading="Account"
            links={[
              { label: 'Cart', href: '#cart' },
              { label: 'Registration', href: '#registration' },
              { label: 'Login', href: '#login' },
            ]}
          />
          <FooterColumn
            heading="Follow us"
            links={[
              {
                label: 'Facebook',
                href: '#facebook',
                iconSrc: '/images/social_icons/facebook.svg',
              },
              {
                label: 'Twitter',
                href: '#twitter',
                iconSrc: '/images/social_icons/twitter.svg',
              },
              {
                label: 'Instagram',
                href: '#instagram',
                iconSrc: '/images/social_icons/instagram.svg',
              },
              {
                label: 'Pinterest',
                href: '#pinterest',
                iconSrc: '/images/social_icons/pinterest.svg',
              },
              {
                label: 'YouTube',
                href: '#youtube',
                iconSrc: '/images/social_icons/youtube.svg',
              },
            ]}
          />
          <div className="mb-8 w-full px-4 sm:w-2/6">
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <p>
              <img
                src="images/logo.webp"
                alt="Little Art Supply Store Logo"
                className="mb-4 h-[60px]"
              />
            </p>
            <p>123 Street Name, Munich, Germany</p>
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
              &copy; 2025 Little Art Supply Store. All rights reserved.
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
              A cozy haven for creatives, offering a wide range of high-quality
              art supplies to inspire your next masterpiece.
            </p>
          </div>
          <div className="w-full text-center lg:w-1/4 lg:text-right">
            <img
              src="/images/social_icons/paypal.svg"
              alt="PayPal"
              className="mr-2 inline-block h-8"
            />
            <img
              src="/images/social_icons/stripe.svg"
              alt="Stripe"
              className="mr-2 inline-block h-8"
            />
            <img
              src="/images/social_icons/visa.svg"
              alt="Visa"
              className="inline-block h-8"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
