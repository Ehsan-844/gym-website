import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Classes from "./components/Classes";
import Pricing from "./components/Pricing";
import Trainers from "./components/Trainers";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import JoinForm from "./components/JoinForm";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

const App = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [adminMode, setAdminMode] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  if (adminMode) {
    return loggedIn ? (
      <AdminDashboard onLogout={() => setLoggedIn(false)} />
    ) : (
      <AdminLogin onLogin={() => setLoggedIn(true)} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar activeSection={activeSection} />
      <main>
        <section id="home"><Hero /></section>
        <section id="features"><Features /></section>
        <section id="about"><About /></section>
        <section id="classes"><Classes /></section>
        <section id="pricing"><Pricing /></section>
        <section id="trainers"><Trainers /></section>
        <section id="testimonials"><Testimonials /></section>
        <section id="contact"><Contact /></section>
        <section id="join" className="py-20 bg-black text-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8 text-center">Join Us</h2>
            <JoinForm />
          </div>
        </section>
      </main>
      <Footer />
      <button
        onClick={() => setAdminMode(true)}
        className="fixed bottom-5 right-5 bg-red-600 text-white px-4 py-2 rounded-md shadow-lg hover:bg-red-700"
      >
        Admin
      </button>
    </div>
  );
};

export default App;
