import React from "react";

// Sample hotel data
const hotelsData = [
  {
    name: "Sea View Resort",
    location: "Goa, India",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1501117716987-c8e7c9b7eab7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Mountain Retreat",
    location: "Manali, India",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "City Lights Hotel",
    location: "Mumbai, India",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1576675781559-6a3cb18f4b95?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Luxury Palace",
    location: "Jaipur, India",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Riverside Inn",
    location: "Kolkata, India",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
  },
];

const Hotels = () => {
  return (
    <main className="px-6 sm:px-10 md:px-24 max-w-7xl mx-auto mt-30 mb-16">
      {/* Page Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center">
        Our Hotels
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-4">
        Explore our premium hotels and enjoy a comfortable stay.
      </p>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {hotelsData.map((hotel, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            {/* Hotel Image */}
            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-52 object-cover"
            />

            {/* Hotel Content */}
            <div className="p-4">
              <h2 className="text-xl font-semibold">{hotel.name}</h2>
              <p className="text-gray-600 text-sm mt-1">{hotel.location}</p>

              {/* Rating & Button */}
              <div className="flex justify-between items-center mt-4">
                <p className="text-yellow-500 font-semibold">{hotel.rating} ★</p>
                <button className="bg-primary text-white px-3 py-1 rounded hover:opacity-90">
                  View Rooms
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Hotels;
