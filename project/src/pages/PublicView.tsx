import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, FileText, Shield } from 'lucide-react';

function PublicView() {
  const { landId } = useParams();

  // Mock data - replace with actual data fetch
  const landRecord = {
    plotNumber: 'PLT-001',
    location: 'Addis Ababa',
    size: '500',
    txHash: '0x123...abc',
    verificationDate: '2024-02-28',
    blockNumber: '12345678',
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#111] rounded-lg p-8 border border-[#FFB842]/10">
          <div className="flex items-center mb-6">
            <Shield className="w-8 h-8 text-[#FFB842] mr-3" />
            <h1 className="text-2xl font-bold">Land Record Verification</h1>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">Property Details</h2>
              <div className="grid gap-4">
                <div className="flex items-center text-gray-400">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Location: {landRecord.location}</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <FileText className="w-4 h-4 mr-2" />
                  <span>Plot Size: {landRecord.size} m²</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#FFB842]/10">
              <h2 className="text-lg font-semibold mb-4">Blockchain Verification</h2>
              <div className="space-y-3 text-sm">
                <p className="text-gray-400">
                  Transaction Hash: <span className="text-[#FFB842]">{landRecord.txHash}</span>
                </p>
                <p className="text-gray-400">
                  Block Number: <span className="text-[#FFB842]">{landRecord.blockNumber}</span>
                </p>
                <p className="text-gray-400">
                  Verification Date: <span className="text-[#FFB842]">{landRecord.verificationDate}</span>
                </p>
              </div>
            </div>

            <div className="bg-green-500/20 text-green-500 p-4 rounded-lg mt-6 flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              This land record has been verified on the blockchain
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicView;