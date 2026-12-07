import React from "react";
import Banner from "../components/Banner";
import FreeBook from "../components/FreeBook";

function Home() {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Banner Section */}
      <Banner />

      {/* Free Books Section */}
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-10">
        <FreeBook />
      </div>
    </div>
  );
}

export default Home;