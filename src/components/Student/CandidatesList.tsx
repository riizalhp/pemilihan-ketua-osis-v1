import React from 'react';
import { ArrowLeft, Eye, Users, GraduationCap } from 'lucide-react';
import { Candidate } from '../../types';

interface CandidatesListProps {
  candidates: Candidate[];
  onBack: () => void;
  onViewDetails: (candidateId: string) => void;
}

export const CandidatesList: React.FC<CandidatesListProps> = ({
  candidates,
  onBack,
  onViewDetails
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
          >
            <ArrowLeft size={20} />
            <span>Kembali ke Dashboard</span>
          </button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Kandidat Ketua OSIS 2025</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kenali para kandidat ketua OSIS dan pelajari visi misi mereka untuk kemajuan sekolah kita bersama.
          </p>
        </div>

        {/* Candidates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="relative">
                <img
                  src={candidate.photo}
                  alt={candidate.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{candidate.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <GraduationCap size={16} />
                    <span className="text-sm">{candidate.class}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Visi</h4>
                  <p className="text-sm text-gray-600 line-clamp-3">{candidate.vision}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Misi (Ringkasan)</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {candidate.mission.slice(0, 2).map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-red-600 font-bold">•</span>
                        <span className="line-clamp-2">{item}</span>
                      </li>
                    ))}
                    {candidate.mission.length > 2 && (
                      <li className="text-red-600 text-sm font-medium">
                        +{candidate.mission.length - 2} misi lainnya
                      </li>
                    )}
                  </ul>
                </div>

                <button
                  onClick={() => onViewDetails(candidate.id)}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Eye size={18} />
                  <span>Lihat Detail</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-12 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Users className="mr-2 text-red-600" size={24} />
            Statistik Kandidat
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">{candidate.name}</p>
                <p className="text-2xl font-bold text-red-600 mt-2">{candidate.votes}</p>
                <p className="text-sm text-gray-600">suara sementara</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            *Data akan diperbarui secara real-time selama periode voting
          </p>
        </div>
      </div>
    </div>
  );
};