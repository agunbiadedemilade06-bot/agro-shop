import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Wheat, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Request Produce', path: '/request' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Wheat className="h-8 w-8 text-green-600" />
            <span className="ml-2 text-2xl font-bold text-green-700">FarmFresh</span>
          </div>
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `text-lg font-medium transition-colors hover:text-green-600 ${isActive ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600'
                  }`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
          {/* Mobile Nav Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-green-600 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  setIsOpen(false);
                }}
                className={({ isActive }) => `block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive ? 'bg-green-100 text-green-700' : 'text-gray-700 hover:bg-green-50'
                  }`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};


export default Navbar;