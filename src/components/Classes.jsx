import React, { useState } from "react";

const Classes = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const classesData = [
    {
      id: 1,
      title: "HIIT Challenge",
      category: "Cardio",
      duration: "45 min",
      instructor: "Alex Johnson",
      schedule: "Mon, Wed, Fri · 7:00 AM",
      image:
        "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    },
    {
      id: 2,
      title: "Power Lifting",
      category: "Strength",
      duration: "60 min",
      instructor: "Mike Peterson",
      schedule: "Tue, Thu · 6:00 PM",
      image:
      "	https://rawpowergym.com/wp-content/uploads/2024/09/AdobeStock_251454966.jpg",
        
    },
    {
      id: 3,
      title: "Yoga Flow",
      category: "Flexibility",
      duration: "60 min",
      instructor: "Sarah Chen",
      schedule: "Mon, Wed, Fri · 6:00 PM",
      image:
        "https://fitbod.me/wp-content/uploads/2021/07/yoga-and-the-gym-on-the-same-day.jpg",
    },
    {
      id: 4,
      title: "Spin Class",
      category: "Cardio",
      duration: "45 min",
      instructor: "Jessica Miller",
      schedule: "Tue, Thu, Sat · 8:00 AM",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUxpDQsH6jbFXzvdE545UTod1r2bXR4ZRUaw&s",
    },
    {
      id: 5,
      title: "CrossFit Challenge",
      category: "Strength",
      duration: "60 min",
      instructor: "David Lee",
      schedule: "Mon–Fri · 5:00 PM",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO4wo8wDR86Hev1flRHCicvbG8WDAIhsR4bQ&s",
    },
    {
      id: 6,
      title: "Mind & Body Balance",
      category: "Mind & Body",
      duration: "60 min",
      instructor: "Emily Parker",
      schedule: "Sat, Sun · 9:00 AM",
      image:
        "	https://www.shutterstock.com/image-photo/dynamic-stretching-routine-fit-man-260nw-2637828751.jpg",
    },
    {
      id: 7,
      title: "Zumba Energy",
      category: "Cardio",
      duration: "50 min",
      instructor: "Lisa Brown",
      schedule: "Mon, Wed · 5:30 PM",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 8,
      title: "Pilates Core",
      category: "Flexibility",
      duration: "55 min",
      instructor: "Nina Carter",
      schedule: "Tue, Thu · 9:00 AM",
      image:
        "https://cdn.mos.cms.futurecdn.net/Uk7BrT9UGpwg9PEsxmExvV.jpg",
    },
    
  ];

  const categories = ["All", "Cardio", "Strength", "Flexibility", "Mind & Body"];

  const filteredClasses =
    selectedCategory === "All"
      ? classesData
      : classesData.filter((cls) => cls.category === selectedCategory);

  const handleScrollToSchedule = (e) => {
    e.preventDefault();
    const section = document.querySelector("#schedule");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="classes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our <span className="text-red-600">Classes</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          From high-intensity workouts to mindful movements, FITELITE offers a wide
          range of classes for all fitness levels.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium border transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-red-600 text-white border-red-600 scale-105"
                  : "border-gray-300 text-gray-700 hover:bg-red-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left"
            >
              <img
                loading="lazy"
                src={cls.image}
                alt={cls.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <span className="text-sm text-red-600 font-semibold">
                  {cls.category} • {cls.duration}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mt-2">
                  {cls.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Instructor: {cls.instructor}
                </p>
                <p className="text-gray-500 text-sm mt-1">{cls.schedule}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Schedule Button */}
        <div className="mt-16">
          <a
            href="#schedule"
            onClick={handleScrollToSchedule}
            className="inline-flex items-center justify-center bg-red-600 text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
          >
            View Full Schedule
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
          </a>
        </div>
      </div>
    </section>
  );
};

export default Classes;
