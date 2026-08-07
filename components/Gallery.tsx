"use client";

import { useState } from "react";
import Image from "next/image";
import FadeIn from "./FadeIn";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const photos = [
  "/images/gallery/gallery1.jpg",
  "/images/gallery/gallery2.jpg",
  "/images/gallery/gallery3.jpg",
  "/images/gallery/gallery4.jpg",
  "/images/gallery/gallery5.jpg",
  "/images/gallery/gallery6.jpg",
];

// Data untuk Lightbox
const slides = photos.map((photo) => ({
  src: photo,
}));

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <FadeIn>
      <section
        id="gallery"
        className="bg-black py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="mb-5 text-center text-5xl font-bold text-white">
            Galeri
          </h2>

          <p className="mb-14 text-center text-gray-400">
            Beberapa hasil foto terbaik kami.
          </p>

          {/* Masonry Gallery */}
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">

            {photos.map((photo, index) => (
              <div
                key={index}
                className="mb-6 overflow-hidden rounded-3xl"
              >
                <div
                  className="cursor-pointer overflow-hidden rounded-3xl"
                  onClick={() => {
                    setCurrentIndex(index);
                    setOpen(true);
                  }}
                >
                  <Image
                    src={photo}
                    alt={`Gallery ${index + 1}`}
                    width={600}
                    height={900}
                    className="
                      w-full
                      h-auto
                      rounded-3xl
                      transition-all
                      duration-500
                      hover:scale-110
                    "
                  />
                </div>
              </div>
            ))}

          </div>

        </div>

        {/* Lightbox */}
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          slides={slides}
          index={currentIndex}
        />

      </section>
    </FadeIn>
  );
}