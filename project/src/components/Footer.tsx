import React from 'react';
import { Link } from 'react-router-dom';
import { Map } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[#111] border-t border-[#FFB842]/10">
      <div className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Map className="h-8 w-8 text-[#FFB842]" />
              <span className="ml-2 text-lg font-bold">LandaChain</span>
            </div>
            <p className="text-gray-400 text-sm">
              Secure and transparent land ownership management on the blockchain.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-[#FFB842] transition-colors">Home</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-[#FFB842] transition-colors">Register Land</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-[#FFB842] transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#FFB842] transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FFB842] transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FFB842] transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Addis Ababa, Ethiopia</li>
              <li>info@landachain.com</li>
              <li>+251 11 234 5678</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#FFB842]/10 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} LandaChain. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;