import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Compass, BookOpen, User } from "lucide-react";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Decks", href: "/deck/vocabulary-for-beginners", icon: BookOpen }, // Mock link to a specific deck
  { name: "Profile", href: "#", icon: User },
];

const Footer = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-1 pointer-events-none flex justify-center">
      <div className="w-full max-w-md pointer-events-auto bg-white/80 dark:bg-[#1e293b]/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-2xl rounded-3xl px-6 py-3 flex items-center justify-between transition-colors duration-300">
        
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className="flex flex-col items-center gap-1 group"
            >
              <div 
                className={`p-2.5 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? "bg-teal-50 text-teal-600 dark:bg-purple-500/20 dark:text-purple-400 scale-110" 
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-300"
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span 
                className={`text-[10px] font-bold transition-colors ${
                  isActive 
                    ? "text-teal-600 dark:text-purple-400" 
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}

      </div>
    </div>
  );
};

export default Footer;
