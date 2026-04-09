import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Greetings & Introductions",
    desc: "Start your conversations right.",
    img: "https://plus.unsplash.com/premium_vector-1764760411520-6f81186b1340?w=600",
  },
  {
    title: "Common Verbs",
    desc: "Action words for daily use.",
    img: "https://contenthub-static.grammarly.com/blog/wp-content/uploads/2021/05/verbs-guide-760x400.png",
  },
  {
    title: "Common Phrases",
    desc: "Sound like a native speaker.",
    img: "https://t3.ftcdn.net/jpg/06/70/21/28/360_F_670212803_UKDqXLa4hNXN03SYFx4ddGN42aQBv7aR.jpg",
  },
  {
    title: "Britannica Dictionary",
    desc: "Expand your exact vocabulary.",
    img: "https://plus.unsplash.com/premium_vector-1682307798482-3d415c287228?w=600",
  },
  {
    title: "Online English",
    desc: "Digital communications.",
    img: "https://img.freepik.com/free-vector/teacher-site-studying-english-online_80328-69.jpg",
  },
  {
    title: "Vocabulary Quiz",
    desc: "Test your existing knowledge.",
    img: "https://imgs.search.brave.com/j8YmjgrrvTLIm3XQGx0OaPFDSosivBFYSZD9cXCwpNE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzEzLzgzLzM2LzEx/LzM2MF9GXzEzODMz/NjExODRfMEJXSmRK/d2Y1Ylpab3hFSndi/OUp6cmYxU2hlNTJ6/STEuanBn",
  },
];

const Rightsection = () => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900 dark:text-white transition-colors">
          Explore Categories <span className="text-teal-500 dark:text-purple-400">✨</span>
        </h2>
        <Link to="/explore" className="text-sm font-bold text-teal-600 hover:text-teal-700 dark:text-gray-400 dark:hover:text-white transition-colors flex items-center gap-1">
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((item, index) => (
          <Link
            key={index}
            to={`/deck/${item.title.replace(/\s+/g, "-").toLowerCase()}`}
            className="group outline-none"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-md dark:shadow-2xl border-2 border-transparent hover:border-teal-200 dark:p-[1px] dark:hover:border-transparent dark:bg-gradient-to-b dark:from-white/10 dark:to-transparent dark:hover:from-purple-500/50 dark:hover:to-pink-500/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative h-[280px] rounded-[22px] overflow-hidden bg-white dark:bg-[#0f172a]">
                {/* IMAGE */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out opacity-90 dark:opacity-80 group-hover:opacity-100"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
                  {/* CONTENT */}
                  <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md group-hover:text-teal-300 dark:group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-200 dark:text-gray-300 drop-shadow-md mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {item.desc}
                  </p>

                  <div className="flex items-center text-sm font-bold text-teal-300 dark:text-purple-400 dark:group-hover:text-pink-400 transition-colors">
                    Explore Deck 
                    <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Rightsection;
