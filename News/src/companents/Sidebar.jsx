import { FaFacebookF, FaInstagram, FaTelegramPlane, FaWhatsapp, FaApple } from "react-icons/fa";
import { IoMoonOutline, IoVolumeHigh } from "react-icons/io5";
import { MdInfoOutline, MdClose } from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="hidden sm:flex fixed top-0 left-0 h-full w-12 lg:w-14 bg-white border-r border-gray-200 z-40 flex-col items-center py-4 space-y-4 text-gray-800">
      
      <div className="space-y-2">
        <button className="bg-gray-200 flex flex-col items-center justify-center hover:bg-gray-300 text-lg font-semibold px-2 py-1 rounded">AZ</button>
        <button className="bg-gray-100 hover:bg-gray-200 text-lg font-semibold px-2 py-1 rounded">RU</button>
        <button className="bg-gray-100 hover:bg-gray-200 text-lg font-semibold px-2 py-1 rounded">TR</button>
      </div>

      <div className="flex flex-col gap-6 text-xl mt-6">
        <MdInfoOutline className="cursor-pointer text-2xl" />
        <IoVolumeHigh className="cursor-pointer text-2xl" />
        <IoMoonOutline className="cursor-pointer text-2xl" />
      </div>

      <div className="border-t w-8 border-gray-300 my-4"></div>

      <div className="flex flex-col gap-4 text-2xl mt-[180px]">
        <FaFacebookF className="cursor-pointer text-blue-700" />
        <FaTelegramPlane className="cursor-pointer  text-blue-500" />
        <FaWhatsapp className="cursor-pointer text-green-500" />
        <FaInstagram className="cursor-pointer text-[#E1306C]" />
        <FaApple className="cursor-pointer text-black" />
      </div>


    </div>
  );
};

export default Sidebar;
