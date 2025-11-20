import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "./../context/AppContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  Bath,
  Building,
  Coffee,
  Eye,
  Mountain,
  TreePalm,
  User,
  Utensils,
  Wifi,
  Star,
  MapPin,
  Phone,
  Car,
  TextCursor,
  CheckCircle,
  Calendar,
} from "lucide-react";

const SingleRoom = () => {
  const { roomData } = useContext(AppContext);
  const { id } = useParams();
  const room = roomData.find((r) => String(r._id) === String(id));

  // ✅ image selection state
  const [selectedImage, setSelectedImage] = useState(0);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [persons, setPersons] = useState("");

  const getAmenityIcon = (amenity) => {
    const iconMap = {
      "Ocean View": Eye,
      "Mountain View": Mountain,
      "City View": Building,
      "Garden View": TreePalm,
      Balcony: Building,
      "Mini Bar": Coffee,
      "Room Service": Utensils,
      "Free WiFi": Wifi,
      "Work Desk": Building,
      "Premium WiFi": Wifi,
      "Concierge Service": User,
      Parking: Car,
      "Smart TV": TextCursor,
      "Spa Access": Bath,
      "Pool Access": Bath,
      Kitchen: Utensils,
      "Living Area": Building,
      "Private Terrace": Building,
      "Butler Service": User,
      Jacuzzi: Bath,
      "Panoramic View": Eye,
    };
    return iconMap[amenity] || CheckCircle;
  };

  // check buuton
  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      toast.error("please select both check-in and check-out  date");
      return;
    }
    toast.success("booking request subitted");
  };

  // ✅ Agar room load nahi hua hai
  if (!room)
    return (
      <div className="p-10 text-center text-gray-500">
        Loading room details...
      </div>
    );

  console.log("roomData:", roomData);

  return (
    <div className="py-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Room Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
            <div className="flex-1">
              {/* Room Type */}
              <h1 className="text-4xl font-bold text-gray-800">
                {room.roomType}
              </h1>

              {/* Hotel Address */}
              <div className="flex items-center gap-1.5 text-amber-600 mb-4">
                <MapPin className="w-5 h-5" />
                <span>{room.hotel.address}</span>
              </div>

              {/* Rating + Availability */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-4 text-amber-500 fill-current" />
                  <span>{room.hotel.rating}</span>
                </div>

                <div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    room.isAvailable
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {room.isAvailable ? "Available" : "Not Available"}
                </div>
              </div>
            </div>

            {/* Room Price + Owner Info */}
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600 mb-2">
                ${room.pricePerNight}{" "}
                <span className="text-gray-500 text-base">/night</span>
              </div>

              <div className="text-gray-600">
                <div className="flex items-center justify-end gap-2">
                  <User className="w-4 h-4" />
                  <span>{room.hotel.ownerName}</span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{room.hotel.contactNumber}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Room Gallery */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Room Gallery
          </h2>

          <div className="flex gap-4">
            {/* Main Image */}
            <img
              src={room.images[selectedImage]}
              alt={`${room.roomType}-Image ${selectedImage + 1}`}
              className="w-3/4 h-100 object-cover rounded-xl"
            />

            {/* Thumbnails */}
            <div className="flex flex-col gap-4 w-1/4">
              {room.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={`h-24 object-cover rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedImage === index
                      ? "ring-4 ring-blue-500 opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* room detelis */}

        <div className=" grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className=" bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold  text-gray-800">
                {" "}
                About This Room
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {room.description}
              </p>
            </div>

            {/*  room faselity */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {" "}
                Room Amenities{" "}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {room.amenities.map((amenity, index) => {
                  const IconComponent = getAmenityIcon(amenity);
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-blue-50 rounded-lg"
                    >
                      <IconComponent className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700 font-medium">
                        {amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/*  Hotel faselity  */}

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {" "}
                Hotel Amenities{" "}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {room.hotel.amenities.map((amenity, index) => {
                  const IconComponent = getAmenityIcon(amenity);
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-blue-50 rounded-lg"
                    >
                      <IconComponent className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700 font-medium">
                        {amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Book this form
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mx-2" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mx-2" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mx-2" />
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    value={persons}
                    onChange={(e) => setPersons(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Room Price */}
                <div className="border-t pt-4 mt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Price per night</span>
                      <span className="text-xl font-bold">
                        ${room.pricePerNight}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleBooking}
                      disabled={!room.isAvailable}
                      className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                        room.isAvailable
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {room.isAvailable
                        ? "Check Availability"
                        : "Not Available"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleRoom;
