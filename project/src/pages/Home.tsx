import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Globe2, Building2, ArrowRight, ChevronRight, CheckCircle, Map } from 'lucide-react';

function Home() {
  const features = [
    {
      title: "Digital Land Registry",
      description: "Transform traditional land records into secure digital assets on the blockchain."
    },
    {
      title: "Smart Contracts",
      description: "Automate land transfers and verify ownership with smart contract technology."
    },
    {
      title: "Instant Verification",
      description: "Verify land ownership instantly through our blockchain network."
    },
    {
      title: "Secure Storage",
      description: "Your documents are encrypted and stored securely on decentralized storage."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Land Records" },
    { number: "5,000+", label: "Users" },
    { number: "25+", label: "Woredas" },
    { number: "99.9%", label: "Uptime" }
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Secure Land Ownership on the
              <span className="text-[#FFB842]"> Blockchain</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              Revolutionary land registry system powered by Cardano blockchain technology. 
              Secure, transparent, and efficient land ownership management in Ethiopia.
            </p>
            <div className="flex space-x-4">
              <Link 
                to="/register"
                className="bg-[#FFB842] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#FFB842]/90 transition-colors flex items-center"
              >
                Register Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/dashboard" 
                className="border border-[#FFB842] text-[#FFB842] px-8 py-3 rounded-lg font-semibold hover:bg-[#FFB842]/10 transition-colors"
              >
                View Records
              </Link>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?auto=format&fit=crop&w=2940&q=80" 
              alt="Ethiopian Agricultural Land" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#111] py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-[#FFB842]">{stat.number}</p>
                <p className="text-gray-400 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Advanced Features</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#111] p-6 rounded-xl border border-[#FFB842]/10">
              <CheckCircle className="w-8 h-8 text-[#FFB842] mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-[#111] py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Why Choose LandaChain</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black p-8 rounded-xl border border-[#FFB842]/10 hover:border-[#FFB842]/30 transition-colors">
              <Shield className="w-12 h-12 text-[#FFB842] mb-6" />
              <h3 className="text-xl font-semibold mb-4">Secure Ownership</h3>
              <p className="text-gray-400">Immutable blockchain records ensure your land ownership is permanently secured.</p>
            </div>
            <div className="bg-black p-8 rounded-xl border border-[#FFB842]/10 hover:border-[#FFB842]/30 transition-colors">
              <Globe2 className="w-12 h-12 text-[#FFB842] mb-6" />
              <h3 className="text-xl font-semibold mb-4">Transparent System</h3>
              <p className="text-gray-400">Public verification of land records promotes transparency and trust.</p>
            </div>
            <div className="bg-black p-8 rounded-xl border border-[#FFB842]/10 hover:border-[#FFB842]/30 transition-colors">
              <Building2 className="w-12 h-12 text-[#FFB842] mb-6" />
              <h3 className="text-xl font-semibold mb-4">Easy Management</h3>
              <p className="text-gray-400">Simple interface for registering and managing your land assets digitally.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-[#FFB842]/20 to-black border border-[#FFB842]/10 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Secure Your Land?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join the future of land ownership management. Register your land on the blockchain today.
          </p>
          <Link
            to="/register" 
            className="bg-[#FFB842] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#FFB842]/90 transition-colors inline-flex items-center"
          >
            Get Started Now
            <ChevronRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default Home;