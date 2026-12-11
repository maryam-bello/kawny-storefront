
"use client";

import { useEffect, useState } from "react";
import { Frame } from "./Media";

type Image = {
  url: string;
  altText?: string;
};

export default function ImageCarousel({
  images,
  title,
  interval = 4000,
}: {
  images: Image[];
  title: string;
  interval?: number;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="relative aspect-[4/5] overflow-hidden">
      {images.map((image, i) => (
        <div
          key={image.url}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            active === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <Frame
            src={image.url}
            alt={image.altText || title}
            label="Product image"
            className="h-full w-full"
          />
        </div>
      ))}
    </div>
  );
}
