import React, { useState } from "react";

function ListGames() {
  const games = [
    {
      id: 1,
      title: "Builder game",
      image: "https://placehold.co/400x200/8B4513/FFF?text=Builder+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Eolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Enim felis aliquam purus sit.volutpat tortor dui. Enim felis aliquam purus sit.",
      players: 4,
      kit: "220v",
      trimestres: 12,
    },
    {
      id: 2,
      title: "Squid game",
      image: "https://placehold.co/400x200/4A90E2/FFF?text=Squid+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Enim felis aliquam purus sit.volutpat tortor dui.",
      players: 6,
      kit: "Kit éolienne",
      trimestres: 8,
    },
    {
      id: 3,
      title: "Tiled game",
      image: "https://placehold.co/400x200/7CB342/FFF?text=Tiled+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui. Enim felis aliquam purus sit.",
      players: 8,
      kit: "Kit domestique",
      trimestres: 10,
    },
    {
      id: 4,
      title: "Prop game",
      image: "https://placehold.co/400x200/FF9800/FFF?text=Prop+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui.",
      players: 5,
      kit: "220v",
      trimestres: 15,
    },
    {
      id: 5,
      title: "Prop game",
      image: "https://placehold.co/400x200/FF9800/FFF?text=Prop+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui.",
      players: 5,
      kit: "220v",
      trimestres: 15,
    },
    {
      id: 6,
      title: "Prop game",
      image: "https://placehold.co/400x200/FF9800/FFF?text=Prop+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui.",
      players: 5,
      kit: "220v",
      trimestres: 15,
    },
    {
      id: 7,
      title: "Prop game",
      image: "https://placehold.co/400x200/FF9800/FFF?text=Prop+Game",
      description:
        "Lorem ipsum dolor sit amet consectetur. Duis feugiat risus id non duis id. Tellus lobortis in volutpat tortor dui.",
      players: 5,
      kit: "220v",
      trimestres: 15,
    },
  ];

  const [expandedIds, setExpandedIds] = useState([]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full h-full flex flex-col pb-8">
        {/* Header */}
        <div className="px-4 md:px-6 lg:px-8 pt-4 md:pt-6 pb-5">
          <h1 className="text-lg md:text-xl font-bold text-gray-900">
            Liste des jeux
          </h1>
        </div>

        {/* Search */}
        <div className="w-full max-w-[1746px] flex flex-col justify-start items-start px-4 md:px-6 lg:px-8 pb-5">
          <div className="w-full min-h-[40px] h-[55px] bg-[#F4F4F5] shadow-sm rounded-full flex justify-start items-center px-4 md:px-6 lg:px-8">
            <div className="flex items-center w-full max-w-[537px]">
              <svg
                className="w-5 h-5 text-gray-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" strokeWidth="2" />
                <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search game..."
                className="flex-1 bg-transparent outline-none text-sm md:text-base text-gray-700 placeholder-gray-400 ml-2"
              />
            </div>
          </div>
        </div>

        {/* Cards Container */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden pb-6 min-h-0">
          <div className="flex gap-4 md:gap-6 h-full items-start py-2 px-4 md:px-6 lg:px-8">
            {games.map((game) => (
              <div
                key={game.id}
                className="flex-shrink-0 w-72 md:w-80 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-full"
              >
                {/* Image */}
                <div className="p-4 pb-3 flex-shrink-0">
                  <img
                    className="w-full h-48 object-cover rounded-xl"
                    src={game.image}
                    alt={game.title}
                  />
                </div>

                {/* Title and Description */}
                <div className="px-5 pb-3 flex-shrink-0">
                  <h2 className="text-gray-900 text-lg font-bold mb-2">{game.title}</h2>

                  <div className="max-h-20 overflow-y-auto">
                    <p className="text-gray-400 text-xs leading-5 text-justify">
                      {expandedIds.includes(game.id)
                        ? game.description
                        : `${game.description.substring(0, 100)}...`}
                      {!expandedIds.includes(game.id) && (
                        <button
                          onClick={() => toggleExpand(game.id)}
                          className="text-blue-500 text-xs font-semibold ml-1"
                        >
                          Lire plus
                        </button>
                      )}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-200 mx-4 flex-shrink-0" />

                {/* Stats */}
                <div className="flex justify-around items-start py-3 px-3 flex-shrink-0">
                  {/* Players */}
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      className="w-6 h-6 text-blue-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    <span className="text-[#9B924B] font-semibold text-sm">{game.players}</span>
                    <span className="text-xs text-black font-medium">Joueurs</span>
                  </div>

                  <div className="w-px h-10 bg-gray-200" />

                  {/* Kit */}
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      className="w-6 h-6 text-blue-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                    </svg>
                    <span className="text-[#9B924B] font-semibold text-sm">{game.kit}</span>
                    <span className="text-xs text-black font-medium text-center">Kit éolienne</span>
                  </div>

                  <div className="w-px h-10 bg-gray-200" />

                  {/* Trimestres */}
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      className="w-6 h-6 text-blue-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                    <span className="text-[#9B924B] font-semibold text-sm">{game.trimestres}</span>
                    <span className="text-xs text-black font-medium">Trimestres</span>
                  </div>
                </div>


                {/* Divider */}
                <div className="h-px bg-gray-200 mx-4 flex-shrink-0" />

                {/* Button */}
                <div className="p-4 flex-shrink-0">
                  <button className="w-full h-10 bg-[#167ABC] hover:bg-[#125F91] rounded-lg text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    Rejoindre
                  </button>

                </div>
              </div>
            ))}
            <div className="w-4 md:w-6 lg:w-8 flex-shrink-0" />
          </div>
        </div>
    </div>
  );
}

export default ListGames;
