import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Marc Zwieranski",
    avatar: "M",
    verified: true,
    rating: 5,
    text: "Owen and the team were excellent from the start. Maybe not the cheapest but all high quality components, great communication, design...",
  },
  {
    name: "Chris Horton",
    avatar: "C",
    verified: true,
    rating: 5,
    text: "I have absolutely no hesitation in recommending Cambridge Solar as a company to install your domestic solar panels. Owen and his team...",
  },
  {
    name: "Kathy Kennedy Bolam",
    avatar: "https://i.pravatar.cc/50?img=5",
    verified: true,
    rating: 5,
    text: "I am based in France and asked Cambridge Solar Limited for advice on a current system which has not been installed correctly...",
  },
  {
    name: "gingerbeard 99",
    avatar: "G",
    verified: true,
    rating: 5,
    text: "I would have no hesitation in recommending Cambridge Solar. The installation was efficient well planned, faultless & tidy with friendly staff...",
  },
];

export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);

  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % reviews.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div className="w-full py-12 bg-white text-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-8">
        Our Reviews Speak For Themselves!
      </h2>

      {/* Carousel */}
      <div className="relative max-w-5xl mx-auto">
        <div className="flex overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className="min-w-full px-2 flex justify-center"
              >
                <div className="bg-white rounded-lg shadow-md border p-6 w-80 text-left relative">
                  {/* Avatar + Name */}
                  <div className="flex items-center mb-3">
                    {typeof review.avatar === "string" &&
                    review.avatar.startsWith("http") ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-full mr-3"
                      />
                    ) : (
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white font-bold mr-3">
                        {review.avatar}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      {review.verified && (
                        <span className="text-blue-500 text-sm">✔ Verified</span>
                      )}
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex text-yellow-400 mb-2">
                    {"★".repeat(review.rating)}
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 text-sm mb-3">
                    {review.text}
                  </p>

                  {/* Read More */}
                  <a
                    href="#"
                    className="font-semibold text-sm text-black underline"
                  >
                    Read More
                  </a>

                  {/* Google Icon */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                    alt="Google"
                    className="w-6 h-6 absolute bottom-4 right-10"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-gray-800" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Read More Button */}
      <div className="mt-8">
        <button className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600">
          READ MORE
        </button>
      </div>
    </div>
  );
}
