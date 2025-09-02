import React from "react";

const steps = [
  {
    stage: "1ST STAGE",
    color: "bg-[#0b63a7] text-white",
    title: "Fill Out The Form",
    desc: "Complete a few simple questions using our online quote form to view a list of PV and battery storage prices.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg"
        fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor"
        className="w-10 h-10 mx-auto mb-4">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M7.5 8.25h9m-9 3h6m-6 3h3m-6.75 2.25h.008v.008h-.008v-.008ZM3 5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25v13.5A2.25 2.25 0 0118.75 21H5.25A2.25 2.25 0 013 18.75V5.25Z" />
      </svg>
    ),
  },
  {
    stage: "2ND STAGE",
    color: "bg-[#f7941d] text-white",
    title: "Pick Your PV System",
    desc: "Choose from our recommended PV systems with all the key information to help you make the right decision.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg"
        fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor"
        className="w-10 h-10 mx-auto mb-4">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M15 6l3 3M9 13l-3 3m0 0v3h3l3-3" />
      </svg>
    ),
  },
  {
    stage: "3RD STAGE",
    color: "bg-[#0b63a7] text-white",
    title: "Book a Free Survey",
    desc: "We’ll be in touch to arrange a suitability survey and email you a full design quotation.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg"
        fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor"
        className="w-10 h-10 mx-auto mb-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" />
      </svg>
    ),
  },
];

const SolarPVEnquiries = () => {
  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Solar PV Enquiries
          </h2>
          <p className="mt-4 text-gray-600">
            We have a simple enquiry process for solar PV panel installation.
            It’s a flexible process as each installation and enquiry is
            different, but generally, they follow this pattern:
          </p>
        </div>

        {/* Steps */}
        <div className="relative flex flex-col md:flex-row justify-center gap-6 mb-10">
          {steps.map((step, i) => (
            <div key={i} className="relative flex-1">
              {/* Gray Connector (behind, except last step) */}
              {i < steps.length - 1 && (
                <div
                  className="absolute top-0 left-[80%] w-[40%] h-full bg-gray-200 z-0"
                  style={{
                    clipPath: "polygon(15% 0, 100% 0, 85% 100%, 0% 100%)",
                  }}
                ></div>
              )}

              {/* Step Shape */}
              <div
                className={`relative z-10 ${step.color} px-6 py-10 text-center font-medium`}
                style={{
                  clipPath: "polygon(15% 0, 100% 0, 85% 100%, 0% 100%)",
                }}
              >
                <div className="text-2xl font-extrabold mb-2">
                  {step.stage}
                </div>
                {step.icon}
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="bg-[#f7941d] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#d67d13] transition"
          >
            GET A FREE QUOTE
          </a>
          <a
            href="#"
            className="bg-[#0b63a7] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#094f85] transition"
          >
            SPEAK TO OUR EXPERTS
          </a>
        </div>
      </div>
    </section>
  );
};

export default SolarPVEnquiries;
