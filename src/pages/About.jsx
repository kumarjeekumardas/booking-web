import React from "react";
import { MapPin, Phone, User } from "lucide-react";

const About = () => {
  return (
    <div className="py-25 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Welcome to QuickBook! We are dedicated to providing the best hotel booking 
            experience with real-time availability and trusted hotels worldwide.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to make hotel booking simple, fast, and secure. 
              We aim to provide users with accurate information, real-time availability, 
              and a hassle-free experience.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              We want to be the most trusted and user-friendly booking platform worldwide.
              Innovation and customer satisfaction are our top priorities.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">

            {[ 
              { name: "John Doe", role: "CEO & Founder" },
              { name: "Jane Smith", role: "CTO" },
              { name: "Alex Johnson", role: "Marketing Head" }
            ].map((member, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg text-center"
              >
                <img
                  src="https://via.placeholder.com/150"
                  alt="Team Member"
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-gray-600 mb-2">{member.role}</p>

                <div className="flex justify-center gap-4 text-gray-500">
                  <MapPin className="w-5 h-5" />
                  <Phone className="w-5 h-5" />
                  <User className="w-5 h-5" />
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            Have any questions? Reach out to us:
          </p>

          <div className="flex justify-center gap-8 text-gray-700 flex-wrap">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>123 Main Street, City</span>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-600" />
              <span>+91 1234567890</span>
            </div>

            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-800" />
              <span>support@quickbook.com</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
