import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_NAME } from '../../constants';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3 group">
            <div className="bg-white p-2 rounded-full text-blue-900 group-hover:bg-yellow-400 transition-colors">
              <GraduationCap size={28} />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold uppercase tracking-wide">{SCHOOL_NAME}</h1>
              <p className="text-xs text-blue-200 hidden md:block">Tri thức - Đạo đức - Sáng tạo</p>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium uppercase tracking-wider hover:text-yellow-400 transition-colors ${
                    isActive ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-700">
          <nav className="flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-6 py-3 text-sm font-medium hover:bg-blue-700 ${
                    isActive ? 'text-yellow-400 bg-blue-700' : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
