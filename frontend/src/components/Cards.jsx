import React from "react";

function Cards({ item }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-72 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{item.name}</h2>

        <p className="text-gray-600 mt-2">{item.title}</p>

        <div className="flex justify-between items-center mt-4">
          <span className="bg-pink-500 text-white px-3 py-1 rounded">
            {item.price}
          </span>

          <button className="border border-pink-500 text-pink-500 px-4 py-2 rounded hover:bg-pink-500 hover:text-white transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;