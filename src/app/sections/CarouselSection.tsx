'use client';

import clsx from 'clsx';
import { initCarousels } from '../../components/carousel/carousel';

import { useEffect } from 'react';

type CarouselImageProps = {
  label: string;
  imageSrc: string;
  imageAlt: string;
  title: React.ReactNode;
  active?: boolean;
};

const CarouselImage = ({
  label,
  imageSrc,
  imageAlt,
  title,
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
        <img src={imageSrc} alt={imageAlt} />
      </div>

      <div className="carousel-caption">{title}</div>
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
        aria-label="Highlights"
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
              label="1 of 3"
              imageSrc="images/slide1.avif"
              imageAlt="Walking Tour in Amsterdam"
              title={
                <>
                  Best <span className="text-primary">Prices</span>
                </>
              }
              active
            />
            <CarouselImage
              label="2 of 3"
              imageSrc="images/slide2.avif"
              imageAlt="Land's End in Cornwall"
              title={
                <>
                  Best <span className="text-primary">Products</span>
                </>
              }
            />
            <CarouselImage
              label="3 of 3"
              imageSrc="images/slide3.avif"
              imageAlt="Mom and daughter play Daniel Tiger game on notebook computer."
              title={
                <>
                  We Love <span className="text-primary">Our Customers</span>
                </>
              }
            />
          </div>
        </div>
      </section>

      <div className="col-sm-1"></div>
    </>
  );
};
