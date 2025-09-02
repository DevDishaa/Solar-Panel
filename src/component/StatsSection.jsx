import React from "react";

const stats = [
  {
    img: "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/quality-1.webp",
    value: "20+",
    label: "Years Experience",
  },
  {
    img: "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/wrench.webp",
    value: "1,600+",
    label: "Installations",
  },
  {
    img: "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/solar-panel.webp",
    value: "18,000+",
    label: "Solar Panels",
  },
  {
    img: "https://cambridge-solar.co.uk/wp-content/uploads/2025/03/thunderbolt.webp",
    value: "6,500+",
    label: "kWp Installed",
  },
];

const StatsSection = () => {
  return (
    <div className="bg-blue-950" style={{background:'url("https://cambridge-solar.co.uk/wp-content/uploads/2025/03/INFO-section-bg.webp")'}}>
    <section className=" py-11">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center space-y-4"
          >
            {/* Icon */}
            <img
              src={item.img}
              alt={item.label}
              className="w-20 h-20 object-contain"
            />

            {/* Value */}
            <h2 className="text-3xl font-bold text-gray-900">{item.value}</h2>

            {/* Label */}
            <p className="text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};

export default StatsSection;
