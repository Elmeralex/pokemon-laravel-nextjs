"use client";

import { useEffect, useState } from "react";

const slides = [
  "/images/centre.1.png",
  "/images/centre.2.png",
  "/images/centre.3.png",
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // Move to the next slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="relative h-48 flex-[3] overflow-hidden rounded-lg">
      {slides.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Banner ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}