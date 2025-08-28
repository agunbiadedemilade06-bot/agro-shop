import { useNavigate } from "react-router-dom"; 
import { Link } from "react-router-dom";
import React, { useState } from 'react';
// Home page component
const Home = () => {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-cover bg-center h-[calc(100vh-4rem)] lg:h-[calc(100vh-6rem)] flex items-center justify-center text-center p-6"
      style={{ backgroundImage: `url(https://placehold.co/1920x1080/4F7942/FFFFFF?text=Fresh+Farm+Produce)` }}>
      <div className="absolute inset-0 bg-black/90"></div>
      <div className="relative z-10 text-white max-w-3xl">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg">
          Sustainably Grown Always Fresh
        </h1>
        <p className="mt-4 text-lg sm:text-xl lg:text-2xl font-light drop-shadow-md">
          From our fields to your table, we deliver the highest quality farm produce.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            to='/request'
            className="bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-transform transform hover:scale-105 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          >
            Request Produce
          </Link>
          <Link
            to='/contact'
            className="bg-white text-green-600 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-transform transform hover:scale-105 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};
export default Home;