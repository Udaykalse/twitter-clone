import { MoreHorizontal } from "lucide-react";
import iconsNamesData from "./iconsNamesData";

function Sidebar() {
  return (
    <div className="flex flex-col justify-between h-screen p-4 border-r border-gray-200">
      <div className="flex flex-col gap-4">
        <div className="text-2xl font-bold text-center md:text-left">X</div>

        <div className="flex flex-col gap-2">
          {iconsNamesData.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-full transition duration-200"
            >
              <div className="p-2">{item.icon}</div>

              <span className="hidden md:inline text-lg font-medium">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <button className="bg-blue-500 text-white font-semibold rounded-full py-2 md:py-3 px-4 md:px-8 hover:bg-blue-600 transition duration-200 w-fit md:w-auto self-center md:self-start">
          <span className="hidden md:inline">Post</span>
          <span className="md:hidden text-lg">+</span>
        </button>
      </div>

      <div className="flex items-center justify-between mt-4 hover:bg-gray-100 p-2 rounded-full transition duration-200">
        <div className="flex items-center gap-2">
          <img
            src="https://via.placeholder.com/40"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
          <div className="hidden md:flex flex-col leading-tight">
            <span className="font-semibold text-sm">udaysama</span>
            <span className="text-gray-500 text-sm">@sarcasticuk_</span>
          </div>
        </div>
        <MoreHorizontal className="hidden md:block" />
      </div>
    </div>
  );
}

export default Sidebar;
