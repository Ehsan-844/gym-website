import React, { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Background images
  const heroBackgrounds = [
    "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/40 z-10"></div>

        {/* Image Layers */}
        {heroBackgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-[1500ms] ${
              index === currentBgIndex
                ? "opacity-100 scale-110"
                : "opacity-0 scale-100"
            }`}
            style={{ backgroundImage: `url(${bg})` }}
          ></div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 flex items-center justify-center h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Left Content */}
            <div className="max-w-2xl transition-all duration-1000 transform">
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight">
                <span className="block">Transform</span>
                <span className="block">
                  Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">
                    Body
                  </span>
                </span>
                <span className="block">
                  Transform Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">
                    Life
                  </span>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl">
                Join FITELITE and experience premium fitness with
                state-of-the-art facilities, expert trainers, and a supportive
                community committed to your success.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-5">
                <a
                  href="#classes"
                  className="group relative overflow-hidden rounded-full bg-red-600 px-8 py-4 text-white font-medium text-lg inline-flex 
                  items-center justify-center transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="relative z-10">Explore Classes</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-500 transform scale-x-0 group-hover:scale-100 transition-all duration-300 origin-left"></div>
                </a>

                <a
                  href="#pricing"
                  className="group relative overflow-hidden rounded-full border-2 border-white px-8 py-4 text-white font-medium text-lg inline-flex 
                  items-center justify-center transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="relative z-10">View Membership</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-500 transform scale-x-0 group-hover:scale-100 transition-all duration-300 origin-left"></div>
                </a>
              </div>

              {/* Member Avatars */}
              <div className="mt-16 flex items-center space-x-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white overflow-hidden ring-2 ring-red-500/20 shadow-lg"
                    >
                      <img
                        src={`https://randomuser.me/api/portraits/${
                          i % 2 === 0 ? "women" : "men"
                        }/${i + 20}.jpg`}
                        alt="gym member"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-white font-bold text-lg">
                  1,000+ members
                </div>
                <div className="text-red-300 text-sm">
                  Join our fitness community
                </div>
              </div>
            </div>

            {/* Right Stats Card */}
            <div
              className={`w-full max-w-md transition-all duration-1000 delay-500 transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-20 opacity-0"
              } hidden lg:block`}
            >
              <div className="bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-xl relative overflow-hidden">
                {/* Decorative gradients */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/20 rounded-full blur-2xl transform translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-400/20 rounded-full blur-2xl transform -translate-x-16"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-semibold text-white">
                      Why Choose Us
                    </h3>
                    <div className="flex space-x-1">
                      <span className="h-2 w-2 rounded-full bg-red-400"></span>
                      <span className="h-2 w-2 rounded-full bg-white/50"></span>
                      <span className="h-2 w-2 rounded-full bg-white/50"></span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {[
                      {
                        title: "Premium Equipment",
                        desc: "Access to the latest fitness technology and high-quality equipment.",
                        icon: (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.63 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        ),
                      },
                      {
                        title: "Expert Trainers",
                        desc: "Certified professionals to guide your fitness journey.",
                        icon: (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2m0 0a5.002 5.002 0 00-9.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        ),
                      },
                      {
                        title: "Flexible Hours",
                        desc: "Open 24/7 to fit your busy schedule.",
                        icon: (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        ),
                      },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-red-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            {item.icon}
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">
                            {item.title}
                          </h3>
                          <p className="text-gray-300 text-sm mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-4 border-t border-white/10">
                    <a
                      href="#features"
                      className="inline-flex items-center text-red-400 font-medium group"
                    >
                      Discover all features
                      <svg
                        className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <a
          href="#classes"
          className="group flex flex-col items-center cursor-pointer"
        >
          <span className="text-white text-sm mb-2">Scroll Down</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-red-500 animate-bounce group-hover:text-red-400 transition-colors duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
