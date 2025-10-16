// Navbar.jsx
import React, { useState, useEffect } from "react";

const Navbar = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Change navbar style on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Enable smooth scrolling for all internal links
  useEffect(() => {
    const links = document.querySelectorAll("a[href^='#']");
    links.forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          setIsOpen(false); // close mobile menu
        }
      });
    });
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Features", href: "#features", id: "features" },
    { name: "About", href: "#about", id: "about" },
    { name: "Classes", href: "#classes", id: "classes" },
    { name: "Pricing", href: "#pricing", id: "pricing" },
    { name: "Trainers", href: "#trainers", id: "trainers" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span
              className={`text-2xl font-extrabold ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              FIT<span className="text-red-600">ELITE</span>
            </span>
            <div
              className={`w-2 h-2 rounded-full animate-pulse ${
                scrolled ? "bg-red-600" : "bg-white"
              }`}
            ></div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-2 mx-1 text-sm font-medium transition-all duration-300 relative group ${
                  activeSection === link.id
                    ? "text-red-600"
                    : scrolled
                    ? "text-gray-800"
                    : "text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
                ></span>
              </a>
            ))}

            <a
              href="#join"
              className={`ml-3 px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 transform hover:translate-y-[-2px] ${
                scrolled
                  ? "bg-red-600 text-white hover:bg-red-700 hover:shadow-lg"
                  : "bg-white text-red-700 hover:bg-gray-100"
              }`}
            >
              Join Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className={`p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500 ${
                scrolled ? "text-gray-800" : "text-white"
              }`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-3 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-100">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-300 ${
                activeSection === link.id
                  ? "text-red-600 bg-red-50"
                  : "text-gray-800 hover:bg-gray-100"
              }`}
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3">
            <a
              href="#join"
              className="block text-center px-6 py-2 rounded-full font-medium text-sm bg-red-600 text-white hover:bg-red-700 transition-all duration-300"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
