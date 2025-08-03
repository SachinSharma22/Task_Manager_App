import React from 'react';
import bgImage from '../assets/homebg.jpg';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0  bg-opacity-50"></div>

      {/* Navigation bar */}
      <div className="relative z-10">
        <nav className="flex items-center justify-between p-4 text-white">
          <h1 className="text-2xl font-bold">Task Manager</h1>
          <div className="flex gap-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/login" className="hover:underline">Login/Signup</Link>
          </div>
        </nav>

        {/* Main content */}
        <div className="flex flex-col items-center justify-center h-[80vh] text-white text-center px-4">
          <h2 className="text-4xl font-bold mb-4">Organize Your Day Effortlessly</h2>
          <p className="text-lg mb-6 max-w-xl text-red-700">
            Our Task Manager helps you stay <span className='text-white font-serif font-semibold'>productive</span> and manage your to-do list with ease. Sign up now and start taking control of your tasks!
          </p>
          <Link
            to="/signup"
            className="bg-white text-black px-6 py-2 rounded hover:bg-red-700 hover:text-white transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
