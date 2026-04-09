import React, { useRef, useEffect, useState } from "react";
import {
  Search,
  Filter,
  Share2,
  Heart,
  Ellipsis,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Flame
} from "lucide-react";

const collections = [
  {
    title: "Vocabulary for Beginners",
    desc: "Learn essential English words used in everyday conversations and build a strong vocabulary foundation.",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600",
    trending: true,
  },
  {
    title: "Master English Grammar",
    desc: "Understand grammar rules clearly and improve both writing and speaking skills.",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
    trending: false,
  },
  {
    title: "Common English Phrases",
    desc: "Practice phrases used in daily conversations to sound natural.",
    img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600",
    trending: true,
  },
  {
    title: "Idioms & Expressions",
    desc: "Discover popular idioms used by native speakers.",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600",
    trending: false,
  },
];

const ExploreSection = () => {
  const [words, setWords] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/words")
      .then((res) => res.json())
      .then((data) => setWords(data))
      .catch((err) => console.error(err));
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -720, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 720, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-[#020617] text-white px-6 py-20 overflow-x-hidden relative">

      {/* Decorative blobs */}
      <div className="absolute top-40 -left-60 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-40 -right-60 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* HEADING */}
      <div className="text-center mb-16 relative z-10 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 text-sm font-medium text-purple-300">
          <Sparkles size={16} className="text-pink-400" /> Start Learning Today
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white drop-shadow-2xl">
          Explore, Learn & <br/><span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">Master English</span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Discover interactive decks, practice vocabulary, and improve your English with modern learning tools designed to keep you engaged.
        </p>
      </div>

      {/* SEARCH */}
      <div className="flex justify-center gap-4 mb-24 relative z-20 sticky top-24">
        <div className="flex items-center bg-[#0f172a]/80 backdrop-blur-xl px-6 py-4 rounded-2xl w-[650px] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] focus-within:ring-2 focus-within:ring-purple-500 focus-within:border-purple-500/50 transition-all duration-300">
          <Search size={22} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search collections..."
            className="bg-transparent outline-none text-base ml-3 w-full placeholder-gray-500 text-white"
          />
        </div>

        <button className="bg-[#0f172a]/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 shadow-xl">
          <Filter size={22} className="text-gray-300" />
        </button>

        <button className="bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-4 rounded-2xl font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:-translate-y-1 transition-all duration-300">
          Search
        </button>
      </div>

      {/* SLIDER */}
      <div className="relative max-w-7xl mx-auto z-10 animate-fade-in-up" style={{animationDelay: "0.2s"}}>

        <div className="flex items-center justify-between mb-8 px-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Zap size={28} className="text-yellow-400" />
            Top Collections
          </h2>
          <div className="flex gap-2">
            {/* LEFT */}
            <button
              onClick={scrollLeft}
              className="bg-white/5 backdrop-blur-md p-3 rounded-full border border-white/10 hover:bg-purple-600 transition"
            >
              <ChevronLeft size={24} />
            </button>
            {/* RIGHT */}
            <button
              onClick={scrollRight}
              className="bg-white/5 backdrop-blur-md p-3 rounded-full border border-white/10 hover:bg-purple-600 transition"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* CARDS */}
        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto scroll-smooth px-6 pb-10 no-scrollbar snap-x snap-mandatory"
        >
          {collections.map((item, index) => (
            <div
              key={index}
              className="snap-center relative bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row gap-8 min-w-[300px] md:min-w-[750px]
              group hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.4)] hover:border-purple-500/30 transition-all duration-500"
            >
              <div className="relative overflow-hidden rounded-2xl md:w-[320px] shrink-0">
                <img
                  src={item.img}
                  alt=""
                  className="w-full h-[220px] object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {item.trending && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-pink-500 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                    <Flame size={14} /> Trending
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between flex-1 py-2">
                <div>
                  <h2 className="text-3xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-gray-400 text-base leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button className="bg-white text-black font-bold px-6 py-3 rounded-xl text-sm hover:bg-purple-100 transition-colors shadow-lg">
                    Start Learning
                  </button>

                  <div className="flex gap-2">
                    {[Share2, Heart, Ellipsis].map((Icon, i) => (
                      <button key={i} className="bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/15 hover:border-purple-500/50 hover:text-purple-400 transition-all">
                        <Icon size={18} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="mt-32 max-w-7xl mx-auto z-10 relative px-6 animate-fade-in-up" style={{animationDelay: "0.3s"}}>
        <h2 className="text-4xl font-bold mb-12 text-center text-white">
          Browse by Category
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Vocabulary", icon: "📚", color: "from-blue-500 to-cyan-500" },
            { name: "Grammar", icon: "✏️", color: "from-purple-500 to-pink-500" },
            { name: "Phrases", icon: "💬", color: "from-orange-500 to-red-500" },
            { name: "Idioms", icon: "🧠", color: "from-green-500 to-emerald-500" },
            { name: "Verbs", icon: "🔤", color: "from-yellow-400 to-orange-500" },
            { name: "Synonyms", icon: "🔁", color: "from-indigo-500 to-purple-500" },
            { name: "Antonyms", icon: "⚖️", color: "from-rose-400 to-pink-500" },
            { name: "Spelling", icon: "🔠", color: "from-teal-400 to-cyan-500" },
          ].map((cat, index) => (
            <div
              key={index}
              className="relative group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center overflow-hidden
              transition-all duration-500 cursor-pointer shadow-lg hover:-translate-y-2 hover:border-white/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl">
                {cat.icon}
              </div>
              <p className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreSection;