import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const trainers = [
  {
    name: "Alex Johnson",
    title: "CrossFit Specialist",
    description: "10+ years experience in CrossFit and functional training",
    image:
      "https://as2.ftcdn.net/v2/jpg/05/24/37/87/1000_F_524378797_bpQ0qPiUVilMWsG0RFl3Z9HL9Jt0tlXO.jpg",
  },
  {
    name: "Sarah Chen",
    title: "Yoga Instructor",
    description:
      "Certified yoga teacher with expertise in multiple disciplines",
    image:
      "https://as2.ftcdn.net/v2/jpg/01/77/81/81/1000_F_177818164_S5YIQR4d2y7bcSmLKSZgZgESQ8uB2ZGK.jpg",
  },
  {
    name: "Mike Peterson",
    title: "Strength Coach",
    description:
      "Former athlete specializing in strength and power development",
    image:
      "https://as2.ftcdn.net/v2/jpg/03/33/91/97/1000_F_333919715_R1mDUWPgwB2CRvSCNnvnmtn64gPY40ZL.jpg",
  },
  {
    name: "Emma Wilson",
    title: "Pilates Expert",
    description:
      "Certified pilates instructor focusing on core strength and flexibility",
    image:
      "https://t3.ftcdn.net/jpg/05/04/64/78/240_F_504647854_oj1aIheV4LsmhRteEYsEkItjPm36gMNX.jpg",
  },
];

const Trainers = () => {
  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          data-aos="fade-down"
        >
          Meet Our <span className="text-red-600">Expert Trainers</span>
        </h2>
        <p
          className="text-gray-600 max-w-2xl mx-auto mb-12"
          data-aos="fade-up"
        >
          Our certified professionals are here to help you achieve your fitness
          goals and guide you toward a stronger, healthier lifestyle.
        </p>

        {/* Trainer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image with overlay */}
              <div className="relative group">
                <img
                  src={trainer.image}
                  alt={`${trainer.name}, ${trainer.title}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-left">
                  <h3 className="text-white text-xl font-bold">
                    {trainer.name}
                  </h3>
                  <p className="text-red-400 font-semibold text-sm">
                    {trainer.title}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4">
                  {trainer.description}
                </p>

                {/* Social Icons */}
                <div className="flex justify-center space-x-4">
                  {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:text-white hover:bg-red-600 transition-all duration-300"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <a
          href="#contact"
          className="inline-block border border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-medium px-6 py-3 rounded-md transition-all duration-300 transform hover:scale-105"
        >
          Book a Training Session
        </a>
      </div>
    </section>
  );
};

export default Trainers;
