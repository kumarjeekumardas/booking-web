import { Warehouse, CalendarArrowDown, Home } from "lucide-react";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import { Link, Outlet, useLocation } from "react-router-dom";

const OwnerLayout = () => {
  const { owner, setOwner } = useContext(AppContext);
  const location = useLocation();

  const sidebarLinks = [
    { name: "Dashboard", path: "/owner", icon: <Home /> },
    { name: "Rooms", path: "/owner/rooms", icon: <Warehouse /> },
    { name: "Bookings", path: "/owner/bookings", icon: <CalendarArrowDown /> },
  ];

  const logout = () => {
    setOwner(false);
    toast.success("Logout successfully");
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 border-b py-3 bg-white">
        <Link to="/owner">
          <img src={assets.logo} alt="Logo" className="h-9" />
        </Link>

        <div className="flex items-center gap-4 text-gray-600">
          <p>Hi, Owner</p>
          <button onClick={logout} className="border rounded-full px-3 py-1">
            Logout
          </button>
        </div>
      </div>

      {/* Sidebar + Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 border-r min-h-screen pt-4 bg-white">

          {sidebarLinks.map((item, index) => {
            const active = location.pathname.startsWith(item.path);

            return (
              <Link
                key={index}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 ${
                  active
                    ? "bg-indigo-100 text-indigo-600 font-medium border-r-4 border-indigo-600"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Main Nested Content */}
        <div className="flex-1 p-6 bg-gray-50">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default OwnerLayout;
