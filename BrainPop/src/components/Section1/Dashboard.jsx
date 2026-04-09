import React, { useEffect, useState } from "react";
import Rightsection from "./Rightsection";
import { useNavigate } from "react-router-dom";
import { BookOpen, Edit3, Flame, ChevronRight } from "lucide-react";
import Card from "../ui/Card";
import API from "../../api/axios";

const Dashboard = () => {
  const navigate = useNavigate();

  // ✅ state inside component
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ fetch user from backend
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/user/profile");
        setUser(res.data);
      } catch (err) {
        console.log("Fetch user error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // ✅ loading UI
  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const name = user?.name || "Student";
  const xp = user?.xp || 0;
  const streak = user?.streak || 0;

  // Greeting
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-purple-500 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen text-gray-900 dark:text-white pb-32">

      {/* Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] hidden dark:block"></div>

      <div className="relative px-6 md:px-10 py-8 max-w-[1400px] mx-auto flex flex-col gap-8">

        {/* HEADER */}
        <div>
          <p className="text-gray-500 flex items-center gap-2">
            <Flame size={16} className="text-orange-500" /> {streak} Day Streak!
          </p>
          <h1 className="text-3xl font-bold">
            {greeting},{" "}
            <span className="text-purple-500">{name}</span>
          </h1>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-5">

          <div
            onClick={() => navigate("/deck/vocabulary-quiz")}
            className="bg-teal-50 dark:bg-teal-900/20 rounded-3xl p-6 cursor-pointer hover:scale-[1.02]"
          >
            <BookOpen size={28} />
            <h2 className="text-xl font-bold mt-4">Vocabulary</h2>
            <p className="text-sm">Learn new words easily.</p>
            <ChevronRight />
          </div>

          <div
            onClick={() => navigate("/deck/grammar")}
            className="bg-pink-50 dark:bg-pink-900/20 rounded-3xl p-6 cursor-pointer hover:scale-[1.02]"
          >
            <Edit3 size={28} />
            <h2 className="text-xl font-bold mt-4">Grammar</h2>
            <p className="text-sm">Improve sentence structure.</p>
            <ChevronRight />
          </div>

        </div>

        {/* PROGRESS */}
        <h3 className="text-xl font-bold mt-4">Your Progress</h3>
        <Card>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <h1 className="text-2xl font-bold">{xp}</h1>
              <p className="text-xs">Total XP</p>
            </div>
            <div>
              <h1 className="text-2xl font-bold">42</h1>
              <p className="text-xs">Words Learned</p>
            </div>
            <div>
              <h1 className="text-2xl font-bold">12</h1>
              <p className="text-xs">Day Streak</p>
            </div>
            <div>
              <h1 className="text-2xl font-bold">   {streak} </h1>
              <p className="text-xs">League</p>
            </div>
          </div>
        </Card>

        {/* RIGHT SECTION */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Explore Decks</h3>

          {Rightsection ? <Rightsection /> : <p>Loading decks...</p>}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;