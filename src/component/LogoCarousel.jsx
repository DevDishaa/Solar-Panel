import React from "react";

const logos = [
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/solaredge.png",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/jasolar.png",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/Foxess-1.png",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/Aiko-2.png",
  "https://cambridge-solar.co.uk/wp-content/uploads/2025/05/Tesla.png",
];

export default function LogoCarousel() {
  return (
    <div className="w-full bg-white py-8 overflow-hidden relative">
      {/* Inline CSS for animation */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 20s linear infinite;
          }
        `}
      </style>

      {/* Marquee Container */}
      <div className="flex overflow-hidden">
        <div className="marquee-track space-x-10">
          {logos.concat(logos).map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-16 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
