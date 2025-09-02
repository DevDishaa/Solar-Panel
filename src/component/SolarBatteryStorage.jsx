import React from "react";

export default function SolarBatteryStorage() {
  return (
    <section
      className="relative bg-white bg-center py-16"
    
    >
      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Image */}
        <div className="flex justify-center">
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/04/Solar-Battery-Storage-image.webp"
            alt="Solar Battery Storage"
            className="rounded-xl shadow-lg max-w-md w-full h-auto"
          />
        </div>

        {/* Right: Text + Buttons */}
        <div className="">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Solar Battery Storage
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            Use renewable energy around the clock when you add battery storage
            to your solar PV system. Battery storage systems help you maximise
            the energy created through your solar panels.
            <br />
            <br />
            The team here installs the latest energy storage solutions for homes
            and businesses. We can provide a fixed-rate quote to fit a battery
            system alongside your panels or as a standalone installation.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/solar-quote/"
              className="bg-[#f7941d] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#d67d13] transition"
            >
              GET A FREE QUOTE
            </a>
            <a
              href="/contact-us/"
              className="bg-blue-500 text-blue-100 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
            >
              SPEAK TO OUR EXPERTS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
