import React, { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Show the scroll-up button after scrolling down a bit
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll smoothly to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0b0c10] text-gray-300 pt-16 pb-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Fit<span className="text-red-600">Life</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Transforming lives through fitness, health, and wellness since 2010.
            Join our community today and start your journey to a better you.
          </p>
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

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Classes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Membership
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Trainers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Working Hours */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">
            Working Hours
          </h4>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>Monday – Friday: 5:00 AM – 11:00 PM</li>
            <li>Saturday: 6:00 AM – 10:00 PM</li>
            <li>Sunday: 7:00 AM – 9:00 PM</li>
            <li>Holidays: 8:00 AM – 8:00 PM</li>
          </ul>
          <button className="mt-5 bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition">
            Book a Session
          </button>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">
            Subscribe to our newsletter for fitness tips, special offers, and
            updates.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 bg-transparent text-gray-200 placeholder-gray-500"
            />
            <button
              type="submit"
              className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition w-full sm:w-auto"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} FitLife. All rights reserved.
      </div>

      {/* Scroll To Top Arrow */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 animate-bounce"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-xl" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
