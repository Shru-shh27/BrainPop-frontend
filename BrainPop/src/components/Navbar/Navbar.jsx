import React, { useState } from "react";
import { Brain, Bell, Settings, User, LogOut, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../App";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // ✅ Get user safely
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="w-full px-6 md:px-10 py-4 bg-white/80 dark:bg-[#020617]/80 backdrop-blur-2xl border-b border-gray-100 dark:border-white/10 sticky top-0 z-50 transition-colors duration-300">

      <div className="max-w-[1400px] mx-auto flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-primary p-2 rounded-xl text-white shadow-sm dark:bg-gradient-to-br dark:from-purple-600 dark:via-fuchsia-500 dark:to-pink-500 dark:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
            <Brain size={24} className="dark:animate-pulse-glow" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-gray-800 dark:text-transparent dark:bg-gradient-to-r dark:from-purple-400 dark:to-pink-400 dark:bg-clip-text transition-all duration-300">
            BrainPop
          </h1>
        </Link>

        {/* CONTROLS */}
        <div className="flex items-center gap-2 md:gap-6">
          
          {/* THEME TOGGLE */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
          >
            {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
          </button>

          <button className="relative p-2 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-purple-400 dark:hover:bg-white/10 transition-colors group hidden md:block">
            <Bell size={22} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-[#020617]"></span>
          </button>

          {/* PROFILE DROPDOWN */}
          <div className="relative ml-2">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 md:gap-3 p-1 md:p-1.5 md:pr-4 border border-gray-200 dark:border-white/10 rounded-full hover:bg-gray-50 dark:hover:bg-white/5 transition-all focus:ring-2 focus:ring-primary dark:focus:ring-purple-500"
            >
              <img
                src="https://images.unsplash.com/vector-1749532960847-0321e8e5c2c7?w=600"
                alt="profile"
                className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover"
              />

              {/* ✅ Dynamic Name */}
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden md:block">
                {user?.name || "Guest"}
              </span>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-[#0f172a]/95 backdrop-blur-xl border border-gray-100 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-2xl py-2 animate-fade-in-up origin-top-right">
                
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5 transition-colors">
                  <User size={16} className="text-primary dark:text-purple-400" /> Profile
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5 transition-colors">
                  <Settings size={16} className="text-gray-500 dark:text-gray-400" /> Settings
                </button>

                <div className="h-px bg-gray-100 dark:bg-white/10 my-1"></div>

                {/* ✅ Logout */}
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-white/5 transition-colors"
                >
                  <LogOut size={16} /> Sign out
                </button>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;