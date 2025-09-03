// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-blueish-bg text-white px-6 md:px-12 py-12">
      {/* Hero Intro */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-greenish-text">
          About Top News
        </h1>
        <p className="text-lg text-whitish-header-text">
          Top News is your daily source of updates, insights, and stories that
          matter most. We cover trending topics, bring clarity to complex issues,
          and keep you informed — anytime, anywhere.
        </p>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto mt-12 text-center">
        <h2 className="text-2xl font-semibold text-greenish-text">Our Mission</h2>
        <p className="mt-4 text-white/90">
          We strive to deliver accurate, unbiased, and engaging news content
          that helps our audience stay ahead. Our passion is empowering people
          with knowledge that shapes conversations and inspires change.
        </p>
      </div>

      {/* What We Do */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16">
        <div className="p-6 bg-blueishbutton-bg rounded-2xl shadow-md text-center">
          <h3 className="text-xl font-bold text-greenish-text">
            Trusted Updates
          </h3>
          <p className="mt-2 text-sm text-whitish-header-text">
            Stay on top of breaking news and trending stories across the globe.
          </p>
        </div>
        <div className="p-6 bg-blueishbutton-bg rounded-2xl shadow-md text-center">
          <h3 className="text-xl font-bold text-greenish-text">
            In-Depth Coverage
          </h3>
          <p className="mt-2 text-sm text-whitish-header-text">
            Get more than headlines — we dive deeper to explain the “why” behind the story.
          </p>
        </div>
        <div className="p-6 bg-blueishbutton-bg rounded-2xl shadow-md text-center">
          <h3 className="text-xl font-bold text-greenish-text">
            Engaging Stories
          </h3>
          <p className="mt-2 text-sm text-whitish-header-text">
            Our content is tailored to keep you both informed and entertained.
          </p>
        </div>
      </div>

      {/* Channel Host / Team Section */}
      <div className="max-w-5xl mx-auto mt-20 text-center">
        <h2 className="text-2xl font-semibold text-greenish-text">Meet the Team</h2>
        <p className="mt-4 text-white/90">
          Top News is powered by passionate storytellers, journalists, and
          digital creators. While our faces may be behind the scenes, our work
          is always front and center for you.
        </p>
        {/* Placeholder Image / Video */}
        <div className="mt-8 flex justify-center">
          <div className="w-48 h-48 rounded-full bg-greenish-text/20 flex items-center justify-center text-greenish-text font-bold">
            Team Photo
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-3xl mx-auto mt-20 text-center">
        <h2 className="text-2xl font-semibold text-greenish-text">
          Join Our Community
        </h2>
        <p className="mt-2 text-white/90">
          Be part of the Top News family — subscribe today and never miss an update.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="bg-greenishbutton-bg text-black px-6 py-3 rounded hover:bg-greenish-text transition">
            Subscribe
          </button>
          <button className="bg-blueishbutton-bg text-black px-6 py-3 rounded hover:bg-greenish-text transition">
            Watch Latest
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
