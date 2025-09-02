import React from "react";
import { Award, Users, PackageCheck, Leaf } from "lucide-react"; // icons

export default function WhyChooseCambridgeSolar() {
  const cards = [
    {
      title: "Unrivalled Experience",
      text: "Our team has over 20 years of industry experience, and our founder has designed and installed renewable energy systems around the globe.",
      icon: <Award className="w-12 h-12 text-blue-900 mx-auto" />,
    },
    {
      title: "Customer Focused",
      text: "We deliver excellent customer service at every stage of the process. From survey to installation, we keep you informed and updated.",
      icon: <Users className="w-12 h-12 text-blue-900 mx-auto" />,
    },
    {
      title: "High-Quality Products",
      text: "Quality is key with renewable energy systems. We invest time and effort in choosing the most productive and reliable components with leading warranties and UK-based technical support.",
      icon: <PackageCheck className="w-12 h-12 text-blue-900 mx-auto" />,
    },
    {
      title: "Environmental Commitment",
      text: "We are committed to helping build a low-carbon economy. Our office roof has a 7 kW solar PV system which generates much more electricity than we use over a year.",
      icon: <Leaf className="w-12 h-12 text-blue-900 mx-auto" />,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12">
          Why Choose <br className="hidden md:block" /> Cambridge Solar?
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md p-6 text-center flex flex-col items-center"
            >
              {card.icon}
              <h5 className="text-xl font-semibold text-blue-900 mt-4 mb-2">
                {card.title}
              </h5>
              <p className="text-gray-600 text-sm">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/solar-quote/"
            className="bg-[#f7941d] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#d67d13] transition"
          >
            GET A FREE QUOTE
          </a>
          <a
            href="/contact-us/"
            className="bg-blue-900 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-800 transition"
          >
            SPEAK TO OUR EXPERTS
          </a>
        </div>
      </div>
    </section>
  );
}
