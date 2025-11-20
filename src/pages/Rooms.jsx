import React from "react";

// Sample hotel data
const hotelsData = [
  {
    name: "Sea View Resort",
    location: "Goa, India",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e7c9b7eab7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Mountain Retreat",
    location: "Manali, India",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "City Lights Hotel",
    location: "Mumbai, India",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1576675781559-6a3cb18f4b95?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Luxury Palace",
    location: "Jaipur, India",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Riverside Inn",
    location: "Kolkata, India",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
  },
];

// Sample room data
const roomsData = [
  {
    name: "Deluxe Room",
    description: "A spacious room with king-sized bed and sea view.",
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Breakfast Included"],
  },
  {
    name: "Suite Room",
    description: "Elegant suite with separate living area and balcony.",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    amenities: ["Free Wi-Fi", "Mini Bar", "Sea View"],
  },
  {
    name: "Standard Room",
    description: "Comfortable room with all basic amenities.",
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1582719478179-43a2a1fa1c72?auto=format&fit=crop&w=800&q=80",
    amenities: ["Free Wi-Fi", "Air Conditioning", "TV"],
  },
  {
    name: "Presidential Suite",
    description: "Luxurious suite with private pool and lounge area.",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1576675781559-6a3cb18f4b95?auto=format&fit=crop&w=800&q=80",
    amenities: ["Private Pool", "Jacuzzi", "Butler Service"],
  },
  {
    name: "Family Room",
    description: "Spacious room suitable for families with children.",
    price: 6000,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
    amenities: ["Extra Beds", "Free Wi-Fi", "Breakfast Included"],
  },
  {
    name: "Single Room",
    description: "Cozy room for single travelers, compact and comfortable.",
    price: 2000,
    image:
      "https://images.unsplash.com/photo-1601908173279-1f7c8f8bfa3a?auto=format&fit=crop&w=800&q=80",
    amenities: ["Free Wi-Fi", "TV", "Air Conditioning"],
  },
];

const assets = {
  check_icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
};

const Accommodations = () => {
  return (
    <main className="px-6 sm:px-10 md:px-24 max-w-7xl mx-auto mt-30 mb-16">
      {/* Hotels Section */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center">Our Hotels</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-4">
        Explore our premium hotels and enjoy a comfortable stay.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {hotelsData.map((hotel, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden relative group"
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 right-3 bg-primary text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View Rooms
            </button>

            <div className="p-4">
              <h2 className="text-xl font-semibold">{hotel.name}</h2>
              <p className="text-gray-600 text-sm mt-1">{hotel.location}</p>
              <p className="text-yellow-500 font-semibold mt-2">{hotel.rating} ★</p>
            </div>
          </div>
        ))}
      </div>

      {/* Rooms Section */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center mt-16">
        Our Luxury Rooms
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-4">
        Choose from a variety of premium rooms designed for comfort and a delightful stay.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {roomsData.map((room, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden relative group"
          >
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 right-3 bg-primary text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Book Now
            </button>

            <div className="p-4">
              <h2 className="text-xl font-semibold">{room.name}</h2>
              <p className="text-gray-700 text-sm mt-1">{room.description}</p>
              <p className="text-primary font-semibold mt-3">₹{room.price}/night</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {room.amenities.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 text-gray-600 text-sm"
                  >
                    <img src={assets.check_icon} alt="" className="w-4 h-4" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Accommodations;
