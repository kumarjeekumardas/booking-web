import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { hotelsData, roomsData } from "../assets/assets.js";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [owner, setOwner] = useState(null);
  const [hotelData, setHotelData] = useState([]);
  const [roomData, setRoomData] = useState([]);
  // FOR hotels logic
  const fetchHotelsData = () => {
    setHotelData(hotelsData);
  };

  useEffect(() => {
    fetchHotelsData();
    fetchRoomsData();
  }, []);

  // FOR Rooms logic
  
  const fetchRoomsData = () => {
    setRoomData(roomsData);
  };

  const value = {
    navigate,
    user,
    setUser,
    owner,
    setOwner,
    hotelData,
    roomData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
