/* eslint-disable @next/next/no-img-element */

type FooterColumnLink = {
  label: string;
  href: string;
  iconSrc?: string;
  iconAlt?: string;
};

type FooterColumnProps = {
  heading: string;
  links: FooterColumnLink[];
};

const FooterColumn = ({ heading, links }: FooterColumnProps) => {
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

export const Footer = () => {
  return (
    <footer className="border-gray-line border-t">
      <div className="container mx-auto px-4 py-10">
        <div className="-mx-4 flex flex-wrap">
          <FooterColumn
            heading="Shop"
            links={[
              { label: 'Shop', href: '/shop.html' },
              { label: 'Woman', href: '/woman.html' },
              { label: 'Men', href: '/men.html' },
              { label: 'Shoes', href: '/shoes.html' },
              { label: 'Accessories', href: '/accessories.html' },
            ]}
          />
          <FooterColumn
            heading="Pages"
            links={[
              { label: 'Shop', href: '/shop.html' },
              { label: 'Product', href: '/single-product-page.html' },
              { label: 'Checkout', href: '/checkout.html' },
              { label: '404', href: '/404.html' },
            ]}
          />
          <FooterColumn
            heading="Account"
            links={[
              { label: 'Cart', href: '/cart.html' },
              { label: 'Registration', href: '/register.html' },
              { label: 'Login', href: '/login.html' },
            ]}
          />
          <FooterColumn
            heading="Follow us"
            links={[
              {
                label: 'Facebook',
                href: '#facebook',
                iconSrc: '/assets/images/social_icons/facebook.svg',
                iconAlt: 'Facebook',
              },
              {
                label: 'Twitter',
                href: '#twitter',
                iconSrc: '/assets/images/social_icons/twitter.svg',
                iconAlt: 'Twitter',
              },
              {
                label: 'Instagram',
                href: '#instagram',
                iconSrc: '/assets/images/social_icons/instagram.svg',
                iconAlt: 'Instagram',
              },
              {
                label: 'Pinterest',
                href: '#pinterest',
                iconSrc: '/assets/images/social_icons/pinterest.svg',
                iconAlt: 'Pinterest',
              },
              {
                label: 'YouTube',
                href: '#youtube',
                iconSrc: '/assets/images/social_icons/youtube.svg',
                iconAlt: 'YouTube',
              },
            ]}
          />
          <div className="mb-8 w-full px-4 sm:w-2/6">
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <p>
              <img
                src="assets/images/template-logo.png"
                alt="Logo"
                className="mb-4 h-[60px]"
              />
            </p>
            <p>123 Street Name, Paris, France</p>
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
              &copy; 2024 Your Company. All rights reserved.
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
              Your shop&apos;s description goes here. This is a brief
              introduction to your shop and what you offer.
            </p>
          </div>
          <div className="w-full text-center lg:w-1/4 lg:text-right">
            <img
              src="/assets/images/social_icons/paypal.svg"
              alt="PayPal"
              className="mr-2 inline-block h-8"
            />
            <img
              src="/assets/images/social_icons/stripe.svg"
              alt="Stripe"
              className="mr-2 inline-block h-8"
            />
            <img
              src="/assets/images/social_icons/visa.svg"
              alt="Visa"
              className="inline-block h-8"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
