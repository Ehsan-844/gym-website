import React, { useState } from "react";
import { motion } from "framer-motion";

const features = [
  {
    id: 1,
    title: "Cutting-Edge Equipment",
    description:
      "Train with advanced machines designed for strength, precision & performance.",
    image:
      "https://thumbs.dreamstime.com/b/wide-perspective-modern-gym-generative-ai-illustration-280601453.jpg?w=768",
    icon: "🏋️",
  },
  {
    id: 2,
    title: "Accessible 24/7",
    description:
      "Your fitness anytime — the gym is open day and night for members.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80",
    icon: "🕒",
  },
  {
    id: 3,
    title: "Elite Personal Training",
    description:
      "Work one-on-one with top trainers who tailor workouts to you.",
    image:
      "https://www.shutterstock.com/image-photo/athletic-fitness-lady-coach-man-260nw-2454586937.jpg",
    icon: "👤",
  },
  {
    id: 4,
    title: "Luxury Amenities",
    description:
      "Enjoy premium facilities: spa, sauna, lounge, hydration stations.",
    image:
      "https://img.freepik.com/free-photo/silhouette-man-gym_23-2148024304.jpg",
    icon: "✨",
  },
  {
    id: 5,
    title: "Customized Programs",
    description:
      "Get workouts and nutrition plans built just for you and your goals.",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1400&q=80",
    icon: "📋",
  },
  {
    id: 6,
    title: "Fitness App Integration",
    description:
      "Connect your workouts, stats, and progress with our mobile app.",
    image:
      "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1400&q=80",
    icon: "📱",
  },
];

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(features[0].id);
  const activeData = features.find((item) => item.id === activeFeature);

  return (
    <div id="features" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="h-0.5 w-8 bg-red-600 mr-3"></div>
            <span className="text-red-600 font-semibold text-sm tracking-wider uppercase">
              Premium Experience
            </span>
            <div className="h-0.5 w-8 bg-red-600 ml-3"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Choose <span className="text-red-600">FITELITE</span>?
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            We combine technology, expertise, and comfort to give you the best
            fitness experience possible.
          </p>
        </div>

        {/* Features */}
        <div className="relative mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
            {/* Left Section */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-3">
                {features.map((feature) => (
                  <motion.div
                    key={feature.id}
                    whileHover={{
                      scale: 1.05,
                      rotateX: 5,
                      rotateY: -5,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveFeature(feature.id)}
                    className={`relative p-5 rounded-xl transition-all duration-300 cursor-pointer transform-gpu ${
                      activeFeature === feature.id
                        ? "bg-red-600 text-white shadow-xl scale-[1.02]"
                        : "bg-white hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-start">
                      <div
                        className={`p-3 rounded-lg text-3xl transition-colors duration-300 ${
                          activeFeature === feature.id
                            ? "bg-white/20"
                            : "bg-gray-100"
                        }`}
                      >
                        {feature.icon}
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold">
                          {feature.title}
                        </h3>
                        <p
                          className={`text-sm mt-1 line-clamp-2 transition-colors duration-300 ${
                            activeFeature === feature.id
                              ? "text-gray-100"
                              : "text-gray-600"
                          }`}
                        >
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Section (Image Preview) */}
            <motion.div
              layout
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="lg:col-span-2 relative h-[500px] lg:h-auto"
            >
              <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative">
                <motion.div
                  key={activeFeature}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent z-10"></div>
                  <img
                    loading="lazy"
                    src={activeData.image}
                    alt={activeData.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {activeData.title}
                    </h3>
                    <p className="text-gray-200">{activeData.description}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ["50+", "Fitness Classes"],
              ["24/7", "Access"],
              ["20+", "Expert Trainers"],
              ["1K+", "Happy Members"],
            ].map(([num, label]) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.05, rotateX: 3, rotateY: -3 }}
                className="p-6 bg-white rounded-xl shadow-md text-center transition-transform duration-300"
              >
                <div className="text-red-600 text-4xl font-bold mb-1">
                  {num}
                </div>
                <p className="text-gray-600">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-20 text-center">
            <motion.a
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              href="#pricing"
              className="inline-flex items-center justify-center bg-red-600 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-red-700 transition-all duration-300"
            >
              Explore Our Membership Options
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
