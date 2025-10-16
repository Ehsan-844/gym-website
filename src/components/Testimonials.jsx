import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    author: "Jennifer K.",
    role: "Member since 2020",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    quote:
      "FitElite completely transformed my fitness journey. The trainers are knowledgeable and the community is so supportive!",
  },
  {
    author: "Mark T.",
    role: "Member since 2019",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    quote:
      "Joining FitElite was the best decision I’ve made for my health. The classes are amazing and the facility is top-notch!",
  },
  {
    author: "David L.",
    role: "Member since 2022",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=687&q=80",
    rating: 5,
    quote:
      "I love the positive energy and personal attention from the trainers. FitElite feels like a second home!",
  },
  {
    author: "Sophie R.",
    role: "Member since 2023",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    quote:
      "The yoga classes helped me find balance and peace. FitElite has the best instructors I’ve ever met!",
  },
  {
    author: "Chris P.",
    role: "Member since 2021",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    rating: 4,
    quote:
      "Great equipment, clean space, and an inspiring atmosphere. Every workout feels like progress!",
  },
  {
    author: "Lara M.",
    role: "Member since 2020",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    rating: 5,
    quote:
      "Their trainers are motivating and push you just enough. I feel stronger and healthier than ever!",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prevIndex) =>
        (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  // Optional: auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const { author, role, image, rating, quote } = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-red-600">Members Say</span>
          </h2>
          <p className="max-w-xl mx-auto text-gray-600 text-lg">
            Don’t just take our word for it – hear from our amazing members.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-700 transform hover:shadow-2xl">
          {/* Image Side */}
          <div className="w-full md:w-1/3 flex justify-center items-center p-8 bg-gradient-to-br from-red-50 to-red-100">
            <div className="rounded-full overflow-hidden w-40 h-40 border-4 border-red-300 shadow-lg">
              <img src={image} alt={author} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-2/3 p-8 md:p-10 text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-4 text-yellow-400">
              {Array.from({ length: rating }).map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="text-gray-700 italic mb-6 text-lg leading-relaxed">
              “{quote}”
            </p>
            <h4 className="text-2xl font-semibold text-gray-900">{author}</h4>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center mt-10 space-x-6">
          <button
            onClick={prevTestimonial}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-full font-medium transition-all shadow-sm"
          >
            ‹ Prev
          </button>
          <button
            onClick={nextTestimonial}
            className="px-5 py-2 bg-red-600 text-white hover:bg-red-700 rounded-full font-medium transition-all shadow-sm"
          >
            Next ›
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === activeIndex ? "bg-red-600" : "bg-gray-300"
              } transition-all duration-300`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
