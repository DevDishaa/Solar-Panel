import React from "react";

export default function EvChargerSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
            Easy Charge With A Home EV Charger
          </h2>

          <p className="text-gray-700 leading-relaxed mb-8">
            Install an EV charger on your driveway and enjoy the convenience of 
            charging your electric car at home. Take advantage of cheaper 
            off-peak rates to save money, and use the latest smart software 
            to monitor and control the process from an app on your phone.
            <br /><br />
            No more waiting for an available public charge point – ask us about 
            installing an EV charger at your home in Cambridgeshire and East Anglia.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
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

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/06/EV-Chargers-For-Your-Electric-Vehicle-1.png"
            alt="EV Charger"
            className="w-full max-w-md md:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}
