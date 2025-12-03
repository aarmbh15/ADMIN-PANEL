import React, { useState, useEffect, useRef } from "react";
import { BellIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import adminIconDefault from "./assets/Admin.png"; // Make sure this path is correct

const AdminHeader = () => {
  const [showAdminBox, setShowAdminBox] = useState(false);
  const adminRef = useRef(null);

  const handleAdminClick = (e) => {
    e.stopPropagation();
    setShowAdminBox((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (adminRef.current && !adminRef.current.contains(event.target)) {
        setShowAdminBox(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 right-0 z-50 bg-white shadow-md border-b border-gray-200 h-16 flex items-center px-4 lg:px-6 md:pl-64 md:w-[calc(100%-16rem)]">
      <div className="flex-grow" />

      <div className="flex items-center space-x-4 sm:space-x-6">
        {/* Today’s Count */}
        <div className="flex items-center text-gray-800 text-sm font-semibold px-3 py-1 rounded gap-2 select-none min-w-[180px]">
          <div className="flex flex-col">
            <span className="text-sm bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-semibold">
              💰 Today’s Count:
            </span>
            <span className="text-base text-green-700 font-bold ml-10">
              ₹ 23,000
            </span>
          </div>
        </div>

        {/* Notification */}
        <div className="relative">
          <BellIcon className="h-6 w-6 text-gray-700 cursor-pointer hover:text-blue-600 transition-transform duration-200" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white">
            <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 animate-ping"></span>
          </span>
        </div>

        {/* Admin Profile Dropdown */}
        <div
          className="relative flex items-center space-x-2 cursor-pointer"
          onClick={handleAdminClick}
          ref={adminRef}
        >
          <a
            href="https://erupaiya.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <GlobeAltIcon className="w-6 h-6 text-black hover:text-indigo-700 transition" />
          </a>

          <div className="relative">
            <img
              src={adminIconDefault}
              alt="Admin"
              className="h-9 w-9 rounded-full object-cover border-2 border-white"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/36"; // fallback image
              }}
            />
            <ChevronDownIcon
              className={`h-4 w-4 text-gray-500 absolute -bottom-1 -right-1 bg-white rounded-full transition-transform duration-300 ${
                showAdminBox ? "rotate-180" : ""
              }`}
            />
          </div>

          {showAdminBox && (
            <div className="absolute right-0 top-14 w-48 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200">
              <a
                href="#"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Your Profile
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Settings
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Sign out
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
