import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, RotateCw } from "lucide-react";
import decksData from "../data/decksData";

const DeckPage = () => {
  const { title } = useParams();
  const deck = decksData[title];

  const [flippedCards, setFlippedCards] = useState({});
  const [learnedCards, setLearnedCards] = useState({});

  const toggleFlip = (index) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const toggleLearned = (index, e) => {
    e.stopPropagation(); // don't flip when clicking learned
    setLearnedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const learnedCount = Object.values(learnedCards).filter(Boolean).length;
  const totalCards = deck ? deck.length : 0;
  const progress = totalCards === 0 ? 0 : Math.round((learnedCount / totalCards) * 100);

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-10 relative overflow-hidden">

      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto z-10 relative">
        {/* HEADER AREA */}
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
            <ArrowLeft size={20} /> Back to Dashboard
          </Link>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-center md:text-left">
            <div>
              <h1 className="text-4xl md:text-5xl font-black capitalize tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                {title.replace(/-/g, " ")}
              </h1>
              <p className="text-gray-400 mt-3 text-lg">
                Tap cards to reveal the meaning. Mark as learned to track your progress.
              </p>
            </div>

            {/* PROGRESS WIDGET */}
            {deck && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 min-w-[250px] shadow-lg animate-fade-in-up">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-300">Progress</span>
                  <span className="font-bold text-purple-400">{progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-500 mt-2 text-center font-medium">
                  {learnedCount} of {totalCards} learned
                </div>
              </div>
            )}
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 perspective-1000">

          {deck &&
            deck.map((item, index) => {
              const isFlipped = flippedCards[index] || false;
              const isLearned = learnedCards[index] || false;

              return (
                <div
                  key={index}
                  className="relative w-full h-[280px] group cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => toggleFlip(index)}
                >
                  <div
                    className={`absolute inset-0 w-full h-full transition-all duration-700 transform-style-3d shadow-xl rounded-3xl ${isFlipped ? "rotate-y-180" : ""
                      }`}
                  >
                    {/* FRONT SIDE (WORD) */}
                    <div
                      className={`absolute inset-0 backface-hidden bg-gradient-to-br border flex flex-col items-center justify-center p-6 rounded-3xl 
                      ${isLearned
                          ? 'from-green-900/40 to-[#0f172a] border-green-500/30'
                          : 'from-[#1e293b] to-[#0f172a] border-white/10 group-hover:border-purple-500/50'
                        }`}
                    >
                      <button
                        onClick={(e) => toggleLearned(index, e)}
                        className={`absolute top-4 right-4 p-2 rounded-full transition-colors z-20 ${isLearned ? 'text-green-400 bg-green-900/50' : 'text-gray-500 hover:text-white hover:bg-white/10'
                          }`}
                      >
                        <CheckCircle size={24} />
                      </button>

                      <div className="flex-1 flex items-center justify-center w-full">
                        <h2 className={`text-4xl font-black tracking-tight text-center ${isLearned ? 'text-green-300' : 'text-white'}`}>
                          {item.word}
                        </h2>
                      </div>
                      <div className="text-gray-500 text-sm flex items-center gap-2 mt-auto">
                        <RotateCw size={14} /> Tap to flip
                      </div>
                    </div>

                    {/* BACK SIDE (MEANING) */}
                    <div
                      className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-purple-900/60 to-pink-900/30 border border-purple-500/30 rounded-3xl p-8 flex flex-col justify-center"
                    >
                      {/* MEANING */}
                      <p className="text-white text-lg font-medium leading-relaxed text-center mb-6">
                        {item.meaning}
                      </p>

                      {/* EXAMPLE */}
                      {item.example && (
                        <div className="mt-auto bg-black/40 p-4 rounded-xl border border-white/5">
                          <p className="text-sm text-pink-300 italic text-center">
                            "{item.example}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* EMPTY STATE */}
        {!deck && (
          <div className="text-center mt-20 p-10 bg-white/5 border border-white/10 rounded-3xl animate-fade-in-up">
            <h2 className="text-2xl font-bold text-gray-300">No data available for this deck.</h2>
            <p className="text-gray-500 mt-2">Try selecting another category from the dashboard.</p>
            <Link to="/" className="inline-block mt-6 px-6 py-3 bg-purple-600 hover:bg-purple-700 transition rounded-xl font-bold">
              Return Home
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default DeckPage;