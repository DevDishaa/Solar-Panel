import { Box } from "lucide-react";
import React from "react";

const AboutSection = () => {
  return (
    <div className="box">
    <section
      className="relative bg-cover bg-center bg-no-repeat py-16"
      style={{
        backgroundImage:
          "url('https://cambridge-solar.co.uk/wp-content/uploads/2025/05/bg-cambridge-solar-1.jpg')",
      }}
    >
      {/* Overlay (optional, for readability) */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left - Image */}
        <div>
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/06/Cambridge-Solar-Expert-Solar-PV-Installations-copy-2.webp"
            alt="Expert Solar PV Installations"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Right - Content */}
        <div className="space-y-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold leading-snug">
            Cambridge Solar:
            <br /> Expert Solar PV
            <br /> Installations
          </h2>

          <p className="leading-relaxed text-gray-100">
            At Cambridge Solar, we specialise in high-quality solar PV
            installations. Our experienced team is here to guide you at every
            stage—whether you’re just exploring the benefits of solar energy or
            ready to get a quote for a system.
            <br />
            <br />
            We design and install premium solar PV solutions across
            Cambridgeshire and East Anglia, helping homeowners and businesses
            reduce energy costs and embrace renewable energy with confidence.
            Trust Cambridge Solar for expert advice, cutting-edge technology,
            and a seamless installation experience.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/solar-quote/"
              className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-yellow-600 transition"
            >
              GET A FREE QUOTE
            </a>
            <a
              href="/contact-us/"
              className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
            >
              SPEAK TO OUR EXPERTS
            </a>
          </div>
        </div>
      </div>
    </section>
      <img src="https://cambridge-solar.co.uk/wp-content/uploads/2025/05/cambridge-solar-installation-bg-element.png" alt="" />
    
    </div>
  );
};

export default AboutSection;
