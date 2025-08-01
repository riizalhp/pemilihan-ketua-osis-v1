import React from 'react';
import { ArrowLeft, GraduationCap, Target, CheckCircle, Video, Image } from 'lucide-react';
import { Candidate } from '../../types';

interface CandidateDetailProps {
  candidate: Candidate;
  onBack: () => void;
}

export const CandidateDetail: React.FC<CandidateDetailProps> = ({ candidate, onBack }) => {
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
            <span>Kembali ke Daftar Kandidat</span>
          </button>
        </div>

        {/* Candidate Profile */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/3">
              <img
                src={candidate.photo}
                alt={candidate.name}
                className="w-full h-80 md:h-full object-cover"
              />
            </div>
            <div className="md:w-2/3 p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{candidate.name.charAt(0)}</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{candidate.name}</h1>
                  <div className="flex items-center space-x-2 text-gray-600 mt-1">
                    <GraduationCap size={18} />
                    <span className="text-lg">{candidate.class}</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Nomor Urut</p>
                  <p className="text-3xl font-bold text-blue-800 mt-1">
                    {parseInt(candidate.id)}
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-600 font-semibold text-sm uppercase tracking-wide">Dukungan Sementara</p>
                  <p className="text-3xl font-bold text-green-800 mt-1">{candidate.votes}</p>
                  <p className="text-sm text-green-600">suara</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <div className="flex items-center mb-6">
            <Target className="text-red-600 mr-3" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Visi</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">{candidate.vision}</p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <div className="flex items-center mb-6">
            <CheckCircle className="text-green-600 mr-3" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Misi</h2>
          </div>
          <div className="space-y-4">
            {candidate.mission.map((item, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign Materials */}
        {(candidate.campaign_video || candidate.campaign_poster) && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Materi Kampanye</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {candidate.campaign_video && (
                <div className="bg-gray-100 rounded-lg p-6 text-center">
                  <Video className="text-blue-600 mx-auto mb-4" size={48} />
                  <h3 className="font-semibold text-gray-800 mb-2">Video Kampanye</h3>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Tonton Video
                  </button>
                </div>
              )}
              {candidate.campaign_poster && (
                <div className="bg-gray-100 rounded-lg p-6 text-center">
                  <Image className="text-green-600 mx-auto mb-4" size={48} />
                  <h3 className="font-semibold text-gray-800 mb-2">Poster Kampanye</h3>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Lihat Poster
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Dukung Kandidat Pilihan Anda</h3>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            Setelah mengenal visi dan misi kandidat, kembali ke dashboard untuk memberikan suara Anda dalam pemilihan ketua OSIS.
          </p>
          <button
            onClick={onBack}
            className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Kembali ke Daftar Kandidat
          </button>
        </div>
      </div>
    </div>
  );
};