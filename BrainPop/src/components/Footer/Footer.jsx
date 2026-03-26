import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo / About */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">BrainPop</h2>

          <p className="text-gray-400 leading-relaxed text-sm">
            Learn English smarter with interactive flashcards, quizzes, and
            vocabulary collections designed to make language learning fun and
            engaging.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5 text-lg">
            <FaGithub className="hover:text-purple-400 cursor-pointer transition" />
            <FaTwitter className="hover:text-purple-400 cursor-pointer transition" />
            <FaLinkedin className="hover:text-purple-400 cursor-pointer transition" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-3 text-sm">
            <li className="hover:text-purple-400 cursor-pointer transition">
              Home
            </li>

            <li className="hover:text-purple-400 cursor-pointer transition">
              Vocabulary
            </li>

            <li className="hover:text-purple-400 cursor-pointer transition">
              Quiz
            </li>

            <li className="hover:text-purple-400 cursor-pointer transition">
              Categories
            </li>

            <li className="hover:text-purple-400 cursor-pointer transition">
              About
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>

          <p className="text-sm text-gray-400">Email: brainpop@gmail.com</p>

          <p className="text-sm text-gray-400 mt-2">
            Support: support@brainpop.com
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Location: Online Learning Platform
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 BrainPop. All rights reserved.</p>

          <div className="flex gap-6 mt-2 md:mt-0">
            <span className="hover:text-purple-400 cursor-pointer transition">
              Privacy
            </span>

            <span className="hover:text-purple-400 cursor-pointer transition">
              Terms
            </span>

            <span className="hover:text-purple-400 cursor-pointer transition">
              Cookies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
