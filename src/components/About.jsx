import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-red-600">FITELITE</span>
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              Founded in 2010, FITELITE has grown to become the premier fitness
              destination in the region. Our mission is to help individuals of
              all fitness levels achieve their health and wellness goals in a
              supportive and motivating environment.
            </p>

            <p className="text-lg text-gray-600 mb-8">
              We believe that fitness is not just about physical strength, but
              also about mental well-being and creating a balanced lifestyle.
              That’s why we offer a comprehensive approach to fitness that
              addresses all aspects of health.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
              {[
                ["10+", "Years of Experience"],
                ["15+", "Expert Trainers"],
                ["50+", "Weekly Classes"],
                ["5000+", "Happy Members"],
              ].map(([num, label]) => (
                <div key={label} className="text-center">
                  <h3 className="text-2xl font-bold text-red-600">{num}</h3>
                  <p className="text-gray-600 text-sm">{label}</p>
                </div>
              ))}
            </div>

            {/* Learn More Button */}
            <a
              href="#contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-medium transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </a>
          </div>

          {/* Right Image with Badge */}
          <div className="relative">
            <img
              loading="lazy"
              src="https://freedesignfile.com/upload/2018/07/Lady-using-laptop-Stock-Photo-01.jpg"
              alt="A woman using a laptop at FITELITE fitness center"
              className="w-full h-[420px] object-cover rounded-xl shadow-xl"
            />
            <div className="absolute bottom-6 left-6 bg-red-600 text-white px-6 py-3 rounded-md shadow-lg">
              <h4 className="text-lg font-semibold">Premium Facilities</h4>
              <p className="text-sm opacity-90">
                15,000 sq ft of workout space
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
