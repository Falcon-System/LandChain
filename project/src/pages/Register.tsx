import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ownerName: '',
    plotNumber: '',
    location: '',
    size: '',
    coordinates: '',
    documentFile: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Register Land Property</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Owner Name</label>
            <input
              type="text"
              value={formData.ownerName}
              onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Plot Number</label>
            <input
              type="text"
              value={formData.plotNumber}
              onChange={(e) => setFormData({ ...formData, plotNumber: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Size (m²)</label>
            <input
              type="number"
              value={formData.size}
              onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Coordinates</label>
            <input
              type="text"
              value={formData.coordinates}
              onChange={(e) => setFormData({ ...formData, coordinates: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              placeholder="e.g., 9.1450° N, 40.4897° E"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Supporting Documents</label>
            <input
              type="file"
              onChange={(e) => setFormData({ ...formData, documentFile: e.target.files?.[0] || null })}
              className="w-full px-4 py-2 rounded-lg bg-[#111] border border-[#FFB842]/20 focus:border-[#FFB842] focus:outline-none"
              accept=".pdf,.jpg,.png"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FFB842] text-black py-3 rounded-lg font-semibold hover:bg-[#FFB842]/90 transition-colors"
          >
            Register Land
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;