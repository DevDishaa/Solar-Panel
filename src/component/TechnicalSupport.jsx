import React from "react";

export default function TechnicalSupport() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cambridge-solar.co.uk/wp-content/uploads/2025/05/bg-cambridge-solar-1.jpg')",
      }}
    >
      {/* Blue overlay */}
      <div className="absolute inset-0 bg-blue-700/80"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left - text */}
        <div className="text-white">
          <h2 className="text-3xl font-bold mb-4">Technical Support</h2>
          <p className="mb-6 leading-relaxed text-lg">
            We provide technical support for solar PV and battery storage
            systems installed by Cambridge Solar and Exeo Energy. For help,
            please visit our Technical Support page.
          </p>
          <a
            href="/tech-support/"
            className="inline-block bg-[#f7941d] text-white px-5 py-3 rounded-md font-semibold hover:bg-[#d67d13] transition"
          >
            EXISTING CUSTOMER TECH SUPPORT
          </a>
        </div>

        {/* Right - image */}
        <div className="flex justify-center">
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/08/tech-support-1.webp"
            alt="Technical Support"
            className="w-64 h-auto"
          />
        </div>
      </div>
    </section>
  );
}
