import React from "react";

// Example blog data
const blogPosts = [
  {
    id: 1,
    title: "Breaking: AI Revolution in News Broadcasting",
    excerpt:
      "Artificial intelligence is transforming the way we create, distribute, and consume news. Let’s explore what this means for the future of journalism.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "The Rise of Citizen Journalism",
    excerpt:
      "With smartphones everywhere, everyday people are breaking stories faster than traditional outlets. Is this the future of reporting?",
    category: "Society",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "How Social Media Shapes Global Politics",
    excerpt:
      "Social platforms have become powerful tools in influencing elections and movements worldwide. Here’s what you should know.",
    category: "Politics",
    image:
      "https://images.unsplash.com/photo-1590608897129-79da98d15971?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
];

const Blog = () => {
  return (
    <section className="min-h-screen bg-blueish-bg p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-white">
          Latest Blogs
        </h1>
        <p className="text-lg text-whitish-header-text mt-3 max-w-2xl mx-auto">
          Dive into trending stories, deep insights, and updates shaping our
          world today.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-dark-blueish-bg rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col"
          >
            {/* Blog Image */}
            <div className="h-56 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover hover:opacity-90 transition"
              />
            </div>

            {/* Blog Info */}
            <div className="p-6 flex flex-col flex-grow">
              <span className="text-greenish-text text-sm font-semibold uppercase">
                {post.category}
              </span>
              <h2 className="text-xl font-bold text-white mt-2">
                {post.title}
              </h2>
              <p className="text-whitish-header-text mt-3 flex-grow">
                {post.excerpt}
              </p>
              <button className="mt-4 bg-greenishbutton-bg text-black py-2 px-4 rounded hover:bg-greenish-text transition font-semibold self-start">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
