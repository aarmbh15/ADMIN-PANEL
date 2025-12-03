import React, { useState } from "react";
import { NavLink } from "react-router-dom"; // Import NavLink for navigation
import {
  MdDashboard,
  MdOutlineAnalytics,
  MdPeople,
  MdOutlineSettings,
} from "react-icons/md";
import {
  FaBox,
  FaPlus,
  FaListAlt,
  FaTags,
  FaUserCircle,
  FaShoppingBag,
  FaTruckLoading,
  FaWindowMaximize,
  FaPercentage,
  FaRegStar,
  FaUsers,
  FaClipboardList,
  FaUserFriends,
  FaShoppingCart,
  FaMoneyBillAlt,
  FaTimesCircle,
  FaUndo,
  FaUserTie,
} from "react-icons/fa";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import logo from "./assets/Tick-logo 1.png"; // Adjust path
import { AiOutlineApi } from "react-icons/ai";

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  // Updated 'to' and structure for the new menu items
  const menuSections = [
    {
      heading: "MAIN",
      menus: [
        {
          label: "Overview",
          icon: <FaClipboardList className="w-5 h-5" />,
          subMenu: [
            { label: "Overview", icon: <FaClipboardList className="w-4 h-4 mr-2 inline" />, to: "/overview" },
            { label: "Analytics", icon: <MdOutlineAnalytics className="w-4 h-4 mr-2 inline" />, to: "/analytics" },
          ],
        },
      ],
    },
    {
      heading: "PRODUCT MANAGEMENT",
      menus: [
        {
          label: "PRODUCTS",
          icon: <FaBox className="w-5 h-5" />,
          subMenu: [
            { label: "All Products", icon: <FaListAlt className="w-4 h-4 mr-2 inline" />, to: "/products/all" },
            { label: "Add Product", icon: <FaPlus className="w-4 h-4 mr-2 inline" />, to: "/products/add" },
          ],
        },
        {
          label: "CATEGORIES",
          icon: <FaTags className="w-5 h-5" />,
          subMenu: [
            { label: "Categories", icon: <FaTags className="w-4 h-4 mr-2 inline" />, to: "/categories" },
            { label: "Subcategories", icon: <FaListAlt className="w-4 h-4 mr-2 inline" />, to: "/subcategories" },
          ],
        },
      ],
    },
    {
      heading: "ORDER MANAGEMENT",
      menus: [
        {
          label: "ORDERS",
          icon: <FaShoppingCart className="w-5 h-5" />,
          subMenu: [
            { label: "All Orders", icon: <FaListAlt className="w-4 h-4 mr-2 inline" />, to: "/orders/all" },
            { label: "Pending Orders", icon: <FaShoppingBag className="w-4 h-4 mr-2 inline" />, to: "/orders/pending" },
            { label: "Completed Orders", icon: <FaMoneyBillAlt className="w-4 h-4 mr-2 inline" />, to: "/orders/completed" },
            { label: "Cancelled Orders", icon: <FaTimesCircle className="w-4 h-4 mr-2 inline" />, to: "/orders/cancelled" },
          ],
        },
        {
          label: "RETURNS / REFUNDS",
          icon: <FaUndo className="w-5 h-5" />,
          subMenu: [
            { label: "Returns / Refunds", icon: <FaUndo className="w-4 h-4 mr-2 inline" />, to: "/returns-refunds" },
          ],
        },
      ],
    },
    {
      heading: "CUSTOMER & INVENTORY",
      menus: [
        {
          label: "CUSTOMERS",
          icon: <FaUsers className="w-5 h-5" />,
          subMenu: [
            { label: "Customer List", icon: <FaUserFriends className="w-4 h-4 mr-2 inline" />, to: "/customers/list" },
            { label: "Customer Details", icon: <FaUserTie className="w-4 h-4 mr-2 inline" />, to: "/customers/details" },
          ],
        },
        {
          label: "INVENTORY",
          icon: <FaTruckLoading className="w-5 h-5" />,
          subMenu: [
            { label: "Low Stock", icon: <FaListAlt className="w-4 h-4 mr-2 inline" />, to: "/inventory/low-stock" },
            { label: "Out-of-stock", icon: <FaTimesCircle className="w-4 h-4 mr-2 inline" />, to: "/inventory/out-of-stock" },
          ],
        },
      ],
    },
    {
      heading: "MARKETING & REVIEWS",
      menus: [
        {
          label: "BANNERS / PROMOTIONS",
          icon: <FaWindowMaximize className="w-5 h-5" />,
          subMenu: [
            { label: "Home Banners", icon: <FaWindowMaximize className="w-4 h-4 mr-2 inline" />, to: "/promotions/banners" },
            { label: "Offers", icon: <FaPercentage className="w-4 h-4 mr-2 inline" />, to: "/promotions/offers" },
          ],
        },
        {
          label: "COUPONS",
          icon: <FaPercentage className="w-5 h-5" />,
          subMenu: [
            { label: "All Coupons", icon: <FaListAlt className="w-4 h-4 mr-2 inline" />, to: "/coupons/all" },
            { label: "Create Coupon", icon: <FaPlus className="w-4 h-4 mr-2 inline" />, to: "/coupons/create" },
          ],
        },
        {
          label: "REVIEWS",
          icon: <FaRegStar className="w-5 h-5" />,
          subMenu: [
            { label: "Product Reviews", icon: <FaRegStar className="w-4 h-4 mr-2 inline" />, to: "/reviews/product" },
          ],
        },
      ],
    },
    {
      heading: "SYSTEM",
      menus: [
        {
          label: "SETTINGS",
          icon: <MdOutlineSettings className="w-5 h-5" />,
          subMenu: [
            { label: "Website settings", icon: <MdOutlineSettings className="w-4 h-4 mr-2 inline" />, to: "/settings/website" },
            { label: "User/Admin Management", icon: <FaUserTie className="w-4 h-4 mr-2 inline" />, to: "/settings/user-admin" },
          ],
        },
        {
          label: "PROFILE",
          icon: <FaUserCircle className="w-5 h-5" />,
          subMenu: [
            { label: "Profile", icon: <FaUserCircle className="w-4 h-4 mr-2 inline" />, to: "/profile" },
          ],
        },
      ],
    },
  ];

  const toggleMenu = (sectionIndex, menuIndex) => {
    const key = `${sectionIndex}-${menuIndex}`;
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <>
      {/* Header */}
      <header
        className="
          fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-200 h-16 flex items-center px-4 lg:px-6
          md:pl-64 md:right-0 md:left-auto md:w-[calc(100%-16rem)]
        "
      >
        {/* Mobile hamburger button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Menu"
          className="md:hidden mr-4 p-1 rounded hover:bg-gray-200"
        >
          <Bars3Icon className="w-6 h-6 text-gray-700" />
        </button>

        {/* Header content filler */}
        <div className="flex-grow" />
      </header>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-64 bg-gray-900 text-gray-300
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          md:flex md:flex-col
          overflow-y-hidden
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-center py-5 border-b border-gray-700">
          <img src={logo} alt="Logo" className="w-10 h-7" />
          <h4 className="font-bold text-xl ml-2">E-Rupaiya</h4>
        </div>

        {/* Dashboard Link */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center px-10 py-4 w-full text-lg font-semibold transition duration-300 ease-in-out cursor-pointer
            ${
              isActive
                ? "text-white bg-indigo-700"
                : "text-indigo-400 hover:bg-indigo-600 hover:text-white"
            }`
          }
          aria-current="page"
        >
          <MdDashboard className="w-6 h-5 mr-3" />
          Dashboard
        </NavLink>

        {/* Menu Sections */}
        <nav className="flex-1 px-2 py-4 overflow-y-auto">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-6">
              <h2 className="px-6 mb-2 text-xs font-semibold uppercase tracking-wider text-teal-400">
                {section.heading}
              </h2>
              {section.menus.map((menu, menuIndex) => {
                const key = `${sectionIndex}-${menuIndex}`;
                const isOpen = openMenus[key] || false;
                return (
                  <div key={key} className="mb-1">
                    <button
                      onClick={() => toggleMenu(sectionIndex, menuIndex)}
                      className="flex items-center justify-between w-full px-6 py-2 rounded hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <div className="flex items-center space-x-3">
                        {menu.icon}
                        <span>{menu.label}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUpIcon className="w-4 h-4" />
                      ) : (
                        <ChevronDownIcon className="w-4 h-4" />
                      )}
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out pl-12 text-sm text-gray-400`}
                      style={{
                        maxHeight: isOpen ? `${menu.subMenu.length * 2.5}rem` : "0",
                        opacity: isOpen ? 1 : 0,
                        paddingTop: isOpen ? "0.25rem" : "0",
                        paddingBottom: isOpen ? "0.25rem" : "0",
                      }}
                    >
                      <ul className="space-y-1">
                        {menu.subMenu.map((subItem, i) => (
                          <li key={i}>
                            <NavLink
                              to={subItem.to || "#"}
                              className={({ isActive }) =>
                                `flex items-center rounded px-2 py-1 hover:text-indigo-400 hover:bg-gray-700 ${
                                  isActive
                                    ? "bg-indigo-700 text-white"
                                    : "text-gray-400"
                                }`
                              }
                            >
                              {subItem.icon && (
                                <span className="mr-2 inline-flex">{subItem.icon}</span>
                              )}
                              {subItem.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;