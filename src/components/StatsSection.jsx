import React from "react";

const stats = [
  { id: 1, value: "250K+", label: "Subscribers" },
  { id: 2, value: "500M+", label: "Views" },
  { id: 3, value: "1.2K+", label: "Videos Published" },
  { id: 4, value: "90+", label: "Countries Reached" },
];

const StatsSection = () => {
  return (
    <section className="bg-white py-16 px-6 w-full">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-blueish-text">
          Our Channel Impact
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Top News is more than just updates. We’re building a global community
          of informed viewers, storytellers, and change-makers.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <h3 className="text-4xl font-bold text-greenish-text">
                {stat.value}
              </h3>
              <p className="text-gray-700 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
