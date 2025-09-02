import React from "react";

export default function LocalSolarInstallers() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left column - Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b63a7] leading-snug">
            Local Solar Panel <br /> Installers
          </h2>
          <p className="mt-6 text-gray-700 leading-relaxed">
            Our experienced team is available to install solar PV panels and
            battery storage systems so you can take advantage of renewable
            energy. We offer reliable solar energy solutions for properties
            across Cambridgeshire, East Anglia and surrounding areas.
            <br /><br />
            Cut your carbon footprint and reduce your monthly electricity bill
            with the latest, high-performance panels. The fit-and-forget systems
            we install have no moving parts and require very little maintenance.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/solar-quote/"
              className="bg-[#f7941d] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#d67d13] transition"
            >
              GET A FREE QUOTE
            </a>
            <a
              href="/contact-us/"
              className="bg-[#0b63a7] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#094f85] transition"
            >
              SPEAK TO OUR EXPERTS
            </a>
          </div>
        </div>

        {/* Right column - Image */}
        <div>
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/03/local-solar-image-1024x781.webp"
            alt="Local solar panel installers"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
