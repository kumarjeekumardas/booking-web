import { motion } from 'framer-motion'
import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const RoomCard = ({ room }) => {   // ✅ Destructure props correctly
  const { navigate } = useContext(AppContext);

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 2, ease: "easeInOut" }}   // ✅ Corrected ease value
    >
      <div className='rounded-xl shadow-xl overflow-hidden transition-transform duration-100 ease-out max-w-80 bg-white px-3 md:px-5'>
        <img
          src={room.images[0]}
          alt={room.type}
          className='w-full h-52 object-cover'
        />
        <h1 className='mt-3 px-4 pt-3 mb-1 text-lg font-semibold text-heading'>
          {room.type}
        </h1>
        <div className='flex items-center gap-4 justify-between'>
          <p className='text-sm px-4 text-gray-600'>
            ${room.pricePerNight}/per night
          </p>
          <button
            onClick={() => {
              navigate(`/room/${room._id}`)
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className='bg-primary text-white rounded-md py-1 mb-3 cursor-pointer px-3'
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default RoomCard;
