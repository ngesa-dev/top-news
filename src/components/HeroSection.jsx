import React from "react";

const HeroSection = () => (
  <section className=" bg-blueish-bg flex flex-col lg:flex-row items-center p-2">
    {/* Left Content */}
    <div className="flex-1 text-center lg:text-left space-y-4">
      <h1 className="text-4xl lg:text-5xl font-bold text-white">
        Top News
      </h1>
      <p className="text-lg text-white/90">
        Your Daily Source of Insights & Updates
      </p>
      <p className="text-base text-whitish-header-text max-w-md mx-auto lg:mx-0">
        Stay informed with comprehensive news coverage tailored for today’s creators and storytellers.
      </p>
      <div className="flex justify-center lg:justify-start gap-4">
        <button className="bg-greenishbutton-bg text-black py-2 px-4 rounded hover:bg-greenish-text transition">
          Watch Latest
        </button>
        <button className="bg-blueishbutton-bg text-black py-2 px-4 rounded hover:bg-greenish-text transition">
          Subscribe
        </button>
      </div>
    </div>

    {/* Right Content — Embedded YouTube Video */}
    <div className="flex-1 mt-8 lg:mt-0 lg:pl-2">
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.youtube-nocookie.com/embed/oNF7_gBqJCQ"
          title="Top News Example Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
        ></iframe>
      </div>
    </div>
  </section>
);

export default HeroSection;
