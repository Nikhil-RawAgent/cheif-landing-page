import React, { useState } from 'react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Çözüm ve Hizmetler' },
    { label: 'Ürünler' },
    { label: 'Teknolojiler' },
    { label: 'İnsan Kaynakları' },
    { label: 'Kurumsal' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="flex justify-between items-center px-12 py-6 bg-white shadow-sm sticky top-0 z-50">
      <div className="font-bold text-xl text-gray-900 hover:text-red-500 transition-colors duration-200 cursor-pointer">
        LOGO
      </div>

      <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-700">
        {navItems.map((item, index) => (
          <li 
            key={index}
            className="cursor-pointer hover:text-red-500 transition-colors duration-200 relative group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
          </li>
        ))}
      </ul>

      <button className="hidden md:block bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
        İletişim
      </button>

      <button 
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
          />
        </svg>
      </button>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden">
          <ul className="px-12 py-6 space-y-4 text-sm font-medium text-gray-700">
            {navItems.map((item, index) => (
              <li 
                key={index}
                className="cursor-pointer hover:text-red-500 transition-colors duration-200 py-2 border-b border-gray-100 last:border-b-0"
                onClick={toggleMobileMenu}
              >
                {item.label}
              </li>
            ))}
            <li className="pt-4">
              <button className="w-full bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg text-sm font-bold transition-all duration-200">
                İletişim
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;