import React from "react";

const merchItems = [
  {
    id: 1,
    name: "Creator Hoodie",
    price: "$45",
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Classic T-Shirt",
    price: "$25",
    img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Snapback Cap",
    price: "$20",
    img: "https://images.unsplash.com/photo-1618889094023-3c798fa13e14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Mug of Ideas",
    price: "$15",
    img: "https://images.unsplash.com/photo-1587731349506-3ea0cd7b0b82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const Merch = () => {
  return (
    <section className="min-h-screen bg-blueish-bg p-8">
      {/* Page Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-white">
          Shop Our Merch
        </h1>
        <p className="text-lg text-whitish-header-text mt-3">
          Rock your style with our exclusive collection designed for creators.
        </p>
      </div>

      {/* Merch Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {merchItems.map((item) => (
          <div
            key={item.id}
            className="bg-dark-blueish-bg rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            {/* Product Image */}
            <div className="h-64 overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover hover:opacity-90 transition"
              />
            </div>

            {/* Product Info */}
            <div className="p-6 flex flex-col justify-between">
              <h2 className="text-xl font-semibold text-white">{item.name}</h2>
              <p className="text-greenish-text font-bold text-lg mt-2">
                {item.price}
              </p>

              <button className="mt-4 bg-greenishbutton-bg text-black py-2 px-4 rounded hover:bg-greenish-text transition font-semibold">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Extra Section */}
      <div className="text-center text-white/80 mt-16">
        <h2 className="text-2xl font-semibold">Limited Edition 🔥</h2>
        <p className="mt-2">
          Grab our exclusive drops before they’re gone forever. Stay tuned for
          new releases!
        </p>
      </div>
    </section>
  );
};

export default Merch;
