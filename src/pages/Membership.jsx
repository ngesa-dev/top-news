import React from "react";

const memberships = [
  {
    id: 1,
    title: "Free",
    price: "$0 / mo",
    features: [
      "Access to latest news",
      "Weekly newsletter",
      "Community forum access",
    ],
    buttonColor: "bg-blueishbutton-bg hover:bg-greenish-text",
  },
  {
    id: 2,
    title: "Standard",
    price: "$9 / mo",
    features: [
      "Everything in Free",
      "Ad-free experience",
      "Exclusive interviews",
      "Early access to content",
    ],
    buttonColor: "bg-greenishbutton-bg hover:bg-blueishbutton-bg",
    highlight: true,
  },
  {
    id: 3,
    title: "Premium",
    price: "$19 / mo",
    features: [
      "Everything in Standard",
      "1-on-1 live Q&A sessions",
      "Behind-the-scenes content",
      "Priority customer support",
    ],
    buttonColor: "bg-blueishbutton-bg hover:bg-greenish-text",
  },
];

const Membership = () => {
  return (
    <section className="min-h-screen bg-blueish-bg py-16 px-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-white">
          Become a Member
        </h1>
        <p className="text-lg text-whitish-header-text mt-3 max-w-2xl mx-auto">
          Support our work and unlock exclusive perks tailored for our
          community.
        </p>
      </div>

      {/* Membership Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {memberships.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-xl shadow-lg p-8 flex flex-col justify-between transition transform hover:scale-105 ${
              plan.highlight
                ? "bg-greenishbutton-bg text-black"
                : "bg-dark-blueish-bg text-white"
            }`}
          >
            {/* Title & Price */}
            <div>
              <h2 className="text-2xl font-bold mb-2">{plan.title}</h2>
              <p className="text-xl font-semibold mb-6">{plan.price}</p>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="text-greenish-text">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <button
              className={`${plan.buttonColor} text-black font-semibold py-2 px-4 rounded transition`}
            >
              Join {plan.title}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Membership;
