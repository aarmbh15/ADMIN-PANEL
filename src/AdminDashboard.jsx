import React, { useState } from "react";
import {
  Bar,
  Doughnut,
  Pie,
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import {
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import {
  FaShoppingCart,
  FaClipboardList,
  FaUsers,
  FaBoxOpen,
  FaChartLine,
  FaHourglassHalf,
  FaUndoAlt,
  FaTimesCircle
} from "react-icons/fa";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Admindashboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const users = [
    {
      initials: "SS",
      username: "ShakibS3561",
      email: "shakib@gmail.com",
      mobile: "9876543210",
      balance: "$8",
      kycStatus: "verified",
      role: "master",
    },
  ];

  const getCurrentDateTime = () => new Date().toLocaleString();
  const formatValue = (val) => typeof val === "number" ? `${val.toLocaleString()}` : val;

  const cards = [
  { title: "Total Sales", value: 1102, color: "bg-violet-600", icon: <FaChartLine /> },
  { title: "Total Orders", value: 495, color: "bg-emerald-600", icon: <FaClipboardList /> },
  { title: "Total Customers", value: 605, color: "bg-cyan-700", icon: <FaUsers /> },
  { title: "Total Products", value: 999, color: "bg-violet-500", icon: <FaBoxOpen /> },
  { title: "Today’s Sales", value: 600, color: "bg-orange-500", icon: <FaShoppingCart /> },
  { title: "Pending Orders", value: 17, color: "bg-purple-700", icon: <FaHourglassHalf /> },
  { title: "Return Requests", value: 1166400, color: "bg-teal-600", icon: <FaUndoAlt /> },
  { title: "Cancelled Orders", value: 160.28, color: "bg-violet-700", icon: <FaTimesCircle /> },
];

  const siteStatsData = {
    labels: ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"],
    datasets: [
      { label: "MONTHLY", data: [6780, 0, 0, 48000, 0, 0, 0, 0, 0, 0, 0, 56565695], backgroundColor: "#1F2937" },
      { label: "WEEKLY", data: [0, 0, 6790, 100, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: "#6EE7B7" },
      { label: "DAILY", data: [0, 20, 677570, 2200, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: "#7C3AED" },
    ],
  };

  const fundTransferData = {
    labels: ["MEN'S", "WOMEN'S", "CUSTOMIZED"],
    datasets: [{
      data: [55, 45, 30],
      backgroundColor: ["#7C3AED", "#22D3EE", "#F59E0B"],
      borderWidth: 0,
      cutout: "85%",
      borderRadius: 10,
    }],
  };

  const statewisePieData = {
    labels: ["Delivered", "Pending", "Shipped", "Cancelled", "Returned"],
    datasets: [{
      data: [25, 15, 30, 10, 20],
      backgroundColor: ["#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"],
      borderWidth: 0,
    }],
  };

  return (
    <div className="min-h-screen bg-gray-300 pt-5 w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h4 className="text-xl font-bold text-gray-800 mb-8">Admin Panel</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {cards.map((card, i) => (
            <div key={i} className={`${card.color} text-white rounded-xl p-4 flex justify-between items-center hover:scale-105 
            transform transition duration-300 ease-in-out cursor-pointer shadow-lg`}>
              <div>
                {/* MODIFIED: Add Rupee symbol only for the first card (Total Sales) */}
                <div className="text-3xl font-bold">
                  {i === 0 ? `₹${formatValue(card.value)}` : formatValue(card.value)}
                </div>
                {/* END MODIFIED */}
                <div className="text-sm mt-1">{card.title}</div>
              </div>
              <div className="text-3xl">{card.icon}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col lg:flex-row gap-6">
         <div className="bg-white rounded-lg shadow-lg p-6 lg:basis-[40%] w-full">
  <h5 className="text-gray-700 font-semibold mb-4">Transaction Report</h5>
  <div style={{ height: 300, width: "100%" }}>
    <Bar
      data={siteStatsData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: {
              font: { size: 12 },
              boxWidth: 15,
            },
          },
          tooltip: {
            mode: "index",
            intersect: false,
          },
        },
        scales: {
          y: {
            min: 0,
            max: 5000000, // 50 lakh
            ticks: {
              stepSize: 500000, // 5 lakh
              callback: (value) => `${value / 100000}L`,
              color: "#4B5563",
              font: {
                size: 12,
                weight: "bold",
              },
            },
            grid: {
              color: "rgba(0,0,0,0.05)",
            },
          },
          x: {
            ticks: {
              color: "#4B5563",
              font: {
                size: 12,
              },
            },
            grid: {
              display: false,
            },
          },
        },
      }}
    />
  </div>
</div>


          <div className="bg-white rounded-lg shadow-lg p-6 lg:basis-[30%] w-full">
            <h5 className="text-gray-700 font-semibold mb-4">Orders by Status</h5>
            <Pie data={statewisePieData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 lg:basis-[30%] w-full">
            <h5 className="text-gray-700 font-semibold mb-4">Category-wise Sales</h5>
            <Doughnut data={fundTransferData} options={{ responsive: true, plugins: { legend: { position: "top" } }, cutout: "85%" }} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Sales History</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead>
                <tr className="bg-purple-50 text-purple-800 text-xs font-bold">
                  <th className="px-4 py-3">Avatar</th>
                  <th className="px-4 py-3">Buyer Name</th>
                  <th className="px-4 py-3">Email/Mobile No.</th>
                  <th className="px-4 py-3">Date & Time</th>
                  <th className="px-4 py-3">Transaction</th>
                  <th className="px-4 py-3">Amount</th>
                  {/* <th className="px-4 py-3">Full Details</th> */}
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {users.map((user, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-4 py-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white font-bold">
                        {user.initials}
                      </div>
                    </td>
                    <td
                      className="px-4 py-3 font-semibold text-purple-700 cursor-pointer hover:underline"
                      onClick={() => handleUserClick(user)}
                    >
                      {user.username}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-gray-800 font-bold">
                        {user.email ? user.email : user.mobile}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-800 font-bold">
                      {getCurrentDateTime()}
                    </td>
                    <td className="px-4 py-3">
  <div className="text-xs font-bold text-gray-800">
    {user.transactionId ? user.transactionId : "N/A"}
  </div>
</td>
                   <td className="px-4 py-3">
  <div className="text-sm font-semibold text-green-700">
    ₹{user.amount ? user.amount.toLocaleString() : "0"}
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      {isModalOpen && selectedUser && (
  <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center">
    <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
      
      <h3 className="text-xl font-bold mb-4 text-purple-700">
        User Details - {selectedUser.username}
      </h3>

      <table className="w-full text-sm text-left text-gray-800 border border-gray-200 rounded-lg overflow-hidden">
        <tbody>

          {/* NAME */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2 w-1/2">Name</td>
            <td className="px-4 py-2">{selectedUser.username}</td>
          </tr>

          {/* EMAIL */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Email</td>
            <td className="px-4 py-2">{selectedUser.email || "N/A"}</td>
          </tr>

          {/* PHONE */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Phone</td>
            <td className="px-4 py-2">{selectedUser.mobile || "N/A"}</td>
          </tr>

          {/* STATUS */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Status</td>
            <td className="px-4 py-2">
              <span className={`px-3 py-1 rounded-full text-white text-xs ${
                selectedUser.status === "active" ? "bg-green-600" : "bg-red-500"
              }`}>
                {selectedUser.status || "Active"}
              </span>
            </td>
          </tr>

          {/* REGISTRATION DATE */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Registration Date</td>
            <td className="px-4 py-2">{selectedUser.registeredOn || getCurrentDateTime()}</td>
          </tr>

          {/* SHIPPING ADDRESS */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Shipping Address</td>
            <td className="px-4 py-2">{selectedUser.address || "Not Available"}</td>
          </tr>

          {/* TOTAL ORDERS */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Total Orders</td>
            <td className="px-4 py-2">{selectedUser.totalOrders || 0}</td>
          </tr>

          {/* TOTAL SPENT */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Total Spent</td>
            <td className="px-4 py-2">₹{selectedUser.totalSpent?.toLocaleString() || "0"}</td>
          </tr>

          {/* LATEST ORDER */}
          <tr className="border-b">
            <td className="font-semibold px-4 py-2">Latest Order</td>
            <td className="px-4 py-2">{selectedUser.latestOrder || "No recent order"}</td>
          </tr>

          {/* LAST LOGIN */}
          <tr>
            <td className="font-semibold px-4 py-2">Last Login</td>
            <td className="px-4 py-2">{selectedUser.lastLogin || "Not Available"}</td>
          </tr>

        </tbody>
      </table>

      {/* FOOTER BUTTONS */}
      <div className="mt-6 text-right space-x-2">
        <button
          onClick={() => window.print()}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Print
        </button>

        <button
          onClick={closeModal}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}



      </div>
    </div>
  );
};

export default Admindashboard;