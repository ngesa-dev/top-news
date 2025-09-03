import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-blueish-bg flex flex-col items-center justify-center p-6">
      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold text-white">
          Contact Us
        </h1>
        <p className="text-lg text-whitish-header-text mt-2">
          We’d love to hear from you! Get in touch below.
        </p>
      </div>

      {/* Contact Form */}
      <form className="bg-dark-blueish-bg w-full max-w-lg p-8 rounded-xl shadow-md space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-white text-sm font-medium mb-2"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter your full name"
            className="w-full p-3 rounded-md bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-greenish-text"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-white text-sm font-medium mb-2"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-md bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-greenish-text"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-white text-sm font-medium mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows="5"
            placeholder="Write your message..."
            className="w-full p-3 rounded-md bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-greenish-text"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-greenishbutton-bg text-black rounded-md hover:bg-greenish-text transition font-semibold"
        >
          Send Message
        </button>
      </form>

      {/* Extra Info */}
      <div className="text-center text-white/80 mt-8">
        <p>Email: support@example.com</p>
        <p>Phone: +254 712 345 678</p>
      </div>
    </section>
  );
};

export default Contact;
