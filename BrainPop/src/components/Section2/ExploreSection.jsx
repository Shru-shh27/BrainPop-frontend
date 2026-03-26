import React, { useRef, useEffect, useState } from "react";
import {
  Search,
  Filter,
  Share2,
  Heart,
  Ellipsis,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const collections = [
  {
    title: "Vocabulary for Beginners",
    desc: "Learn essential English words used in everyday conversations and build a strong vocabulary foundation.",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600",
  },
  {
    title: "Master English Grammar",
    desc: "Understand grammar rules clearly and improve both writing and speaking skills with structured lessons.",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
  },
  {
    title: "Common English Phrases",
    desc: "Practice phrases used in daily conversations to sound more natural and fluent.",
    img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600",
  },
  {
    title: "Idioms & Expressions",
    desc: "Discover popular idioms and expressions used by native English speakers.",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600",
  },
];

const ExploreSection = () => {
  const [words, setWords] = useState([]);
  const sliderRef = useRef(null);
  useEffect(() => {
    console.log("Fetching words...");
    fetch("http://localhost:8080/api/words")
      .then((res) => res.json())
      .then((data) => setWords(data))
      .catch((err) => console.error(err));
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -720,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 720,
      behavior: "smooth",
    });
  };

  return (
    
    <div className="bg-[#0f172a] text-white py-16 px-6 overflow-x-hidden">
      <h1 className="text-red-500">ExploreSection Loaded</h1>
      {/* MAIN HEADING */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore, Learn & Master English
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto">
          Discover interactive decks, practice vocabulary, and improve your
          English skills with engaging learning collections.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="flex justify-center gap-3 mb-16">
        <div className="flex items-center bg-[#1f2937] px-5 py-3 rounded-full w-[650px] shadow-md focus-within:ring-2 focus-within:ring-purple-500">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search collections, decks, or categories..."
            className="bg-transparent outline-none text-sm ml-3 w-full placeholder-gray-400"
          />
        </div>

        <button className="bg-[#1f2937] p-3 rounded-full hover:bg-[#374151] transition">
          <Filter size={18} />
        </button>

        <button className="bg-purple-600 px-7 py-3 rounded-full hover:bg-purple-500 transition shadow-md">
          Search
        </button>
      </div>

      {/* SLIDER SECTION */}
      <div className="relative max-w-6xl mx-auto">
        {/* LEFT BUTTON */}
        <button
          onClick={scrollLeft}
          className="absolute -left-6 top-1/2 -translate-y-1/2 bg-[#1f2937] p-3 rounded-full hover:bg-purple-600 transition z-10 shadow-lg"
        >
          <ChevronLeft size={24} />
        </button>

        {/* CARD CONTAINER */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-5 no-scrollbar hover:scale-[1.02]"
        >
          {collections.map((item, index) => (
            <div
              key={index}
              className="bg-[#1f2937] rounded-2xl p-10 flex gap-6 min-w-[700px] shadow-xl hover:shadow-purple-900/40 transition"
            >
              <img
                src={item.img}
                alt="learning"
                className="w-[260px] h-[180px] rounded-xl object-cover"
              />

              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{item.title}</h2>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* BUTTONS */}
                <div className="flex items-center gap-3 mt-4">
                  <button className="bg-purple-600 px-5 py-2 rounded-full text-sm hover:bg-purple-500 transition">
                    View Collection →
                  </button>

                  <button className="bg-[#111827] p-2 rounded-full hover:bg-purple-600 transition">
                    <Share2 size={16} />
                  </button>

                  <button className="bg-[#111827] p-2 rounded-full hover:bg-purple-600 transition">
                    <Heart size={16} />
                  </button>

                  <button className="bg-[#111827] p-2 rounded-full hover:bg-purple-600 transition">
                    <Ellipsis size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT BUTTON */}
        <button
          onClick={scrollRight}
          className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#1f2937] p-3 rounded-full hover:bg-purple-600 transition z-10 shadow-lg"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* FEATURED CATEGORIES */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold text-center mb-8">
          Featured English Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Vocabulary", icon: "📚" },
            { name: "Grammar", icon: "✏️" },
            { name: "Common Phrases", icon: "💬" },
            { name: "Idioms", icon: "🧠" },
            { name: "Phrasal Verbs", icon: "🔤" },
            { name: "Synonyms", icon: "🔁" },
            { name: "Antonyms", icon: "⚖️" },
            { name: "Spelling", icon: "🔠" },
          ].map((cat, index) => (
            <div
              key={index}
              className="bg-[#1f2937] rounded-xl p-6 flex flex-col items-center justify-center text-center
              hover:bg-purple-600 transition duration-300 cursor-pointer shadow-lg hover:scale-105"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>

              <p className="text-sm font-semibold">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreSection;
