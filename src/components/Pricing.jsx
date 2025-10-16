import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      duration: "per month",
      features: [
        "Gym access (6 AM - 10 PM)",
        "Basic fitness equipment",
        "Locker room access",
        "2 group classes per week",
        "Fitness assessment",
      ],
      buttonText: "Choose Basic",
      highlighted: false,
      animation: "fade-right",
    },
    {
      name: "Premium",
      price: "$59",
      duration: "per month",
      features: [
        "24/7 gym access",
        "Full equipment access",
        "Unlimited group classes",
        "1 free PT session monthly",
        "Nutrition consultation",
        "Access to sauna & spa",
      ],
      buttonText: "Choose Premium",
      highlighted: true,
      animation: "fade-up",
    },
    {
      name: "Elite",
      price: "$99",
      duration: "per month",
      features: [
        "24/7 gym access",
        "Full equipment access",
        "Unlimited group classes",
        "4 PT sessions monthly",
        "Monthly body composition",
        "Personal nutrition plan",
        "Access to all amenities",
      ],
      buttonText: "Choose Elite",
      highlighted: false,
      animation: "fade-left",
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          data-aos="fade-down"
        >
          Membership Plans at <span className="text-red-600">FITELITE</span>
        </h2>
        <p
          className="text-gray-600 max-w-2xl mx-auto mb-12"
          data-aos="fade-up"
        >
          Choose the perfect membership plan that fits your fitness goals,
          schedule, and lifestyle.
        </p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              data-aos={plan.animation}
              className={`relative rounded-2xl shadow-md bg-white p-6 md:p-8 border transition-transform duration-300 hover:-translate-y-2 ${
                plan.highlighted
                  ? "border-red-600 scale-105 shadow-xl"
                  : "border-gray-200"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-semibold px-3 py-1 rounded-bl-lg shadow-md">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-4xl md:text-5xl font-extrabold text-red-600">
                {plan.price}
                <span className="text-base font-medium text-gray-600 ml-1">
                  {plan.duration}
                </span>
              </p>

              <ul className="text-gray-700 text-left mt-6 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-green-500 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                aria-label={`Select the ${plan.name} plan`}
                className={`mt-8 w-full py-3 rounded-lg font-semibold border border-red-600 transition-all duration-300 transform hover:scale-105 ${
                  plan.highlighted
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "text-red-600 hover:bg-red-600 hover:text-white"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Call-to-Action Box */}
        <div
          className="bg-white rounded-2xl shadow-md p-10 max-w-3xl mx-auto mt-16"
          data-aos="fade-up"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Need Something Special?
          </h3>
          <p className="text-gray-600 mb-6">
            Contact us for corporate or personalized membership options tailored to your needs.
          </p>
          <a
            href="#contact"
            className="inline-block bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-md font-medium transition-all duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
