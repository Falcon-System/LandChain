import React from 'react';
import { Link } from 'react-router-dom';
import { Map } from 'lucide-react';

function Navbar() {
  return (
    <nav className="bg-black border-b border-[#FFB842]/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Map className="h-8 w-8 text-[#FFB842]" />
            <span className="ml-2 text-xl font-bold">LandaChain</span>
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-[#FFB842] transition-colors">Home</Link>
            <Link to="/register" className="hover:text-[#FFB842] transition-colors">Register Land</Link>
            <Link to="/dashboard" className="hover:text-[#FFB842] transition-colors">Dashboard</Link>
          </div>
          <Link 
            to="/register" 
            className="bg-[#FFB842] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#FFB842]/90 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;