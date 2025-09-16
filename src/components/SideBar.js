import { FaUser, FaSearch, FaTh, FaTachometerAlt,  // Dashboard             // Grid
  FaImages,         // Gallery
  FaBolt,           // Lightbolt
  FaHistory,        // History
  FaCog,            // Settings
  FaQuestionCircle, // Help
  FaCircle    } from "react-icons/fa"; // Using react-icons

function Sidebar() {
  return (
    <div
      className="w-20 h-screen flex flex-col items-center py-6 space-y-6"
      style={{ backgroundColor: "#FF5900" }} 
    >
      {/* Icons */}
      
      <FaTachometerAlt className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaTh className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaSearch className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaImages className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaBolt className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaHistory className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaCog className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaQuestionCircle className="text-white text-2xl cursor-pointer hover:text-orange-200" />
      <FaCircle className="text-white text-2xl cursor-pointer hover:text-orange-200" /><div className="bg-white text-orange-500 p-3 rounded-full cursor-pointer hover:scale-110 transition-transform">
        <FaUser className="text-2xl" />
      </div>
      {/* Add more icons here */}
    </div>
  );
}

export default Sidebar;
