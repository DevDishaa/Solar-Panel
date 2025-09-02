import React, { useState, useEffect } from "react";

const images = [
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/Banner-img1.webp",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/Banner-img2-1.webp",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/banner-img4.webp",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/banner-image5.webp",
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{
        background:'url("https://cambridge-solar.co.uk/wp-content/uploads/2025/04/Cambridge-solar-hero-section-img.webp")'
    }}>
    <section className=" py-30" >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Left Content */}
        <div className="space-y-6">
          {/* Stars */}
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/03/Stars.webp"
            alt="5 Stars"
            className="h-8"
          />

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
            High-Performance <br /> Solar Panel Systems
          </h1>

          {/* Subheading */}
          <p className="text-lg text-white">
            Providing homes and businesses with Solar Energy, Battery Storage,
            EV Charging Systems and General Electrical Services.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/solar-pv/"
              className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600"
            >
              SOLAR PV
            </a>
            <a
              href="/battery-storage/"
              className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600"
            >
              BATTERY STORAGE
            </a>
            <a
              href="/electrical-services/"
              className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600"
            >
              ELECTRICAL
            </a>
            <a
              href="/ev-chargers/"
              className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600"
            >
              EV CHARGERS
            </a>
          </div>
        </div>

        {/* Right Carousel */}
        <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-lg">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Slide ${index}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? "bg-orange-500" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </section>
  );
};

export default HeroSection;
