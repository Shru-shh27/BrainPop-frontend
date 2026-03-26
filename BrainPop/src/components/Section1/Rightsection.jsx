import React from "react";

const categories = [
  {
    title: "Greetings & Introductions",
    img: "https://plus.unsplash.com/premium_vector-1764760411520-6f81186b1340?w=600",
  },
  {
    title: "Common Verbs",
    img: "https://contenthub-static.grammarly.com/blog/wp-content/uploads/2021/05/verbs-guide-760x400.png",
  },
  {
    title: "Common Phrases",
    img: "https://t3.ftcdn.net/jpg/06/70/21/28/360_F_670212803_UKDqXLa4hNXN03SYFx4ddGN42aQBv7aR.jpg",
  },
  {
    title: "Britannica Dictionary",
    img: "https://plus.unsplash.com/premium_vector-1682307798482-3d415c287228?w=600",
  },
  {
    title: "Online English",
    img: "https://img.freepik.com/free-vector/teacher-site-studying-english-online_80328-69.jpg",
  },
  {
    title: "Vocabulary Quiz",
    img: "https://t3.ftcdn.net/jpg/06/70/21/28/360_F_670212803_UKDqXLa4hNXN03SYFx4ddGN42aQBv7aR.jpg",
  },
];

const Rightsection = () => {
  return (
    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((item, index) => (
        <div
          key={index}
          className="bg-[#1f2937] rounded-2xl p-4 shadow-lg hover:scale-105 hover:shadow-purple-500/20 transition duration-300"
        >
          <h3 className="text-sm font-semibold text-white">{item.title}</h3>

          <button className="text-xs text-purple-400 mt-1 hover:text-purple-500">
            View All
          </button>

          <img
            src={item.img}
            alt={item.title}
            className="w-full h-[200px] object-cover rounded-xl mt-3"
          />
        </div>
      ))}
    </div>
  );
};

export default Rightsection;