'use client';

import clsx from 'clsx';
import { initCarousels } from '../../components/carousel/carousel';

import { useEffect } from 'react';

type CarouselImageProps = {
  label: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  active?: boolean;
};

const CarouselImage = ({
  label,
  imageSrc,
  imageAlt,
  title,
  subtitle,
  active = false,
}: CarouselImageProps) => {
  return (
    <div
      className={clsx('carousel-item', active)}
      role="group"
      aria-roledescription="slide"
      aria-label={label}
    >
      <div className="carousel-image">
        <a href="#">
          <img src={imageSrc} alt={imageAlt} />
        </a>
      </div>

      <div className="carousel-caption">
        <h3>
          <a href="#">{title}</a>
        </h3>

        <div>
          <p>
            <span className="contrast">{subtitle}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export const CarouselSection = () => {
  useEffect(() => {
    initCarousels();
  });

  return (
    <>
      <section
        className="carousel"
        aria-roledescription="carousel"
        aria-label="Highlighted television shows"
      >
        <div className="carousel-inner">
          <div className="controls">
            <button
              type="button"
              className="rotation pause"
              aria-label="Stop automatic slide show"
            >
              <svg
                width="42"
                height="34"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  className="background"
                  x="2"
                  y="2"
                  rx="5"
                  ry="5"
                  width="38"
                  height="24"
                ></rect>
                <rect
                  className="border"
                  x="4"
                  y="4"
                  rx="5"
                  ry="5"
                  width="34"
                  height="20"
                ></rect>

                <polygon className="pause" points="17 8 17 20"></polygon>

                <polygon className="pause" points="24 8 24 20"></polygon>

                <polygon className="play" points="15 8 15 20 27 14"></polygon>
              </svg>
            </button>

            <button
              type="button"
              className="previous"
              aria-controls="myCarousel-items"
              aria-label="Previous Slide"
            >
              <svg
                width="42"
                height="34"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  className="background"
                  x="2"
                  y="2"
                  rx="5"
                  ry="5"
                  width="38"
                  height="24"
                ></rect>
                <rect
                  className="border"
                  x="4"
                  y="4"
                  rx="5"
                  ry="5"
                  width="34"
                  height="20"
                ></rect>
                <polygon points="9 14 21 8 21 11 33 11 33 17 21 17 21 20"></polygon>
              </svg>
            </button>

            <button
              type="button"
              className="next"
              aria-controls="myCarousel-items"
              aria-label="Next Slide"
            >
              <svg
                width="42"
                height="34"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  className="background"
                  x="2"
                  y="2"
                  rx="5"
                  ry="5"
                  width="38"
                  height="24"
                ></rect>
                <rect
                  className="border"
                  x="4"
                  y="4"
                  rx="5"
                  ry="5"
                  width="34"
                  height="20"
                ></rect>
                <polygon points="9 11 21 11 21 8 33 14 21 20 21 17 9 17"></polygon>
              </svg>
            </button>
          </div>

          <div id="myCarousel-items" className="carousel-items" aria-live="off">
            <CarouselImage
              label="1 of 6"
              imageSrc="assets/images/main-slider/5.jpg"
              imageAlt="Walking Tour in Amsterdam"
              title="Dynamic Europe: Amsterdam, Prague, Berlin"
              subtitle="7 pm Tuesday, March 3, on TV"
              active
            />
            <CarouselImage
              label="2 of 6"
              imageSrc="assets/images/main-slider/4.jpg"
              imageAlt="Land's End in Cornwall"
              title="Travel to Southwest England and Paris"
              subtitle="Sept. 14 to Sept. 24 or 27 hola"
            />
            <CarouselImage
              label="3 of 6"
              imageSrc="assets/images/main-slider/2.png"
              imageAlt="Mom and daughter play Daniel Tiger game on notebook computer."
              title="Great Children's Programming on Public TV"
            />
            <CarouselImage
              label="4 of 6"
              imageSrc="assets/images/main-slider/4.jpg"
              imageAlt="A man in a suit and fedora and a woman with coiffed hair look sternly into the camera."
              title="Foyle’s War Revisited"
              subtitle="8 pm Sunday, March 8, on TV: Sneak peek at the final season."
            />
            <CarouselImage
              label="5 of 6"
              imageSrc="assets/images/main-slider/5.jpg"
              imageAlt="British flag with WILL-TV host David Thiel."
              title="Great Britain Vote"
            />
            <CarouselImage
              label="6 of 6"
              imageSrc="assets/images/main-slider/2.png"
              imageAlt="Mid-American Gardener panelists on the set"
              title="Mid-American Gardener: Thursdays at 7 pm"
              subtitle="Watch the latest episodes."
            />
          </div>
        </div>
      </section>

      <div className="col-sm-1"></div>
    </>
  );
};
