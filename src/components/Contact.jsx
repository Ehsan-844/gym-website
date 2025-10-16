import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Contact <span className="text-red-600">Us</span>
          </h2>
          <p className="text-gray-600 mt-3">
            Have a question or want to learn more? Reach out to our team!
          </p>
        </div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Side - Contact Info */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6 text-gray-700">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="text-red-600 text-xl mt-1">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>123 Fitness Street</p>
                  <p>Healthy City, HC 12345</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="text-red-600 text-xl mt-1">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>+1 (555) 123-4567</p>
                  <p>Mon–Fri 6:00 AM – 10:00 PM</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="text-red-600 text-xl mt-1">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p>info@fitelite.com</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex space-x-4 text-red-600 text-lg">
                <a href="#" className="hover:text-red-700">
                  <FaFacebookF />
                </a>
                <a href="#" className="hover:text-red-700">
                  <FaInstagram />
                </a>
                <a href="#" className="hover:text-red-700">
                  <FaTwitter />
                </a>
                <a href="#" className="hover:text-red-700">
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
