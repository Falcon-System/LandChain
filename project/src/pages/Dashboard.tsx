import React from 'react';
import { MapPin, FileText } from 'lucide-react';

function Dashboard() {
  // Mock data - replace with actual data from your backend
  const landRecords = [
    {
      id: '1',
      plotNumber: 'PLT-001',
      location: 'Addis Ababa',
      size: '500',
      txHash: '0x123...abc',
      status: 'Verified',
    },
    {
      id: '2',
      plotNumber: 'PLT-002',
      location: 'Dire Dawa',
      size: '750',
      txHash: '0x456...def',
      status: 'Pending',
    },
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">My Land Records</h1>
      
      <div className="grid gap-6">
        {landRecords.map((record) => (
          <div 
            key={record.id}
            className="bg-[#111] rounded-lg p-6 border border-[#FFB842]/10 hover:border-[#FFB842]/30 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Plot {record.plotNumber}</h3>
                <div className="flex items-center text-gray-400 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  {record.location}
                </div>
                <div className="flex items-center text-gray-400">
                  <FileText className="w-4 h-4 mr-2" />
                  {record.size} m²
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                record.status === 'Verified' 
                  ? 'bg-green-500/20 text-green-500' 
                  : 'bg-yellow-500/20 text-yellow-500'
              }`}>
                {record.status}
              </span>
            </div>
            
            <div className="pt-4 border-t border-[#FFB842]/10">
              <p className="text-sm text-gray-400">
                Transaction Hash: <span className="text-[#FFB842]">{record.txHash}</span>
              </p>
              <div className="mt-4 flex space-x-4">
                <button className="text-sm text-[#FFB842] hover:text-[#FFB842]/80 transition-colors">
                  View Details
                </button>
                <button className="text-sm text-[#FFB842] hover:text-[#FFB842]/80 transition-colors">
                  Download Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;