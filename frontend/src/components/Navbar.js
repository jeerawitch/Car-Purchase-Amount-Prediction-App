import { useState } from "react";
import { Search, Menu, X, Car } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Car size={28} />
            </div>
            <span className="text-2xl font-bold text-blue-900 tracking-tight">
              BLUE<span className="text-blue-600">DRIVE</span>
            </span>
          </div>

          {/* Desktop Links - แสดงผลเมื่อจอขนาดใหญ่ (lg ขึ้นไป) */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#"
              className="text-blue-900 font-medium hover:text-blue-600 transition"
            >
              หน้าหลัก
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium hover:text-blue-600 transition"
            >
              รถทั้งหมด
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium hover:text-blue-600 transition"
            >
              โปรโมชั่น
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium hover:text-blue-600 transition"
            >
              ติดต่อเรา
            </a>

            <div className="relative group">
              <input
                type="text"
                placeholder="ค้นหารถที่ใช่..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 lg:w-64 transition-all"
              />
              <Search
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
            </div>

            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200 whitespace-nowrap">
              เข้าสู่ระบบ
            </button>
          </div>

          {/* Hamburger Menu Button - แสดงผลเมื่อจอขนาดกลางและเล็ก (ต่ำกว่า lg) */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-blue-900 p-2 hover:bg-gray-100 rounded-lg transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Overlay */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100 ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 py-6 space-y-4 shadow-xl">
          {/* Search in Mobile */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="ค้นหารถที่ใช่..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search
              className="absolute left-3 top-3.5 text-gray-400"
              size={20}
            />
          </div>

          <nav className="flex flex-col space-y-4">
            <a
              href="#"
              className="text-blue-900 font-semibold text-lg py-2 border-b border-gray-50"
            >
              หน้าหลัก
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium text-lg py-2 border-b border-gray-50"
            >
              รถทั้งหมด
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium text-lg py-2 border-b border-gray-50"
            >
              โปรโมชั่น
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium text-lg py-2 border-b border-gray-50"
            >
              ติดต่อเรา
            </a>
          </nav>

          <div className="pt-4">
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg">
              เข้าสู่ระบบ
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
