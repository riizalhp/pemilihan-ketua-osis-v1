import React, { useState } from 'react';
import { ArrowLeft, Download, TrendingUp, Users, Trophy, BarChart3 } from 'lucide-react';
import { Candidate } from '../../types';

interface VotingResultsProps {
  candidates: Candidate[];
  totalVotes: number;
  onBack: () => void;
}

export const VotingResults: React.FC<VotingResultsProps> = ({
  candidates,
  totalVotes,
  onBack
}) => {
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');
  
  const sortedCandidates = [...candidates].sort((a, b) => b.votes - a.votes);
  const winner = sortedCandidates[0];
  const maxVotes = Math.max(...candidates.map(c => c.votes));

  const getPercentage = (votes: number) => {
    return totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : '0.0';
  };

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return `${index + 1}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium mr-6"
            >
              <ArrowLeft size={20} />
              <span>Kembali ke Dashboard</span>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Hasil Pemilihan</h1>
              <p className="text-gray-600">Ketua OSIS 2025</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('chart')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'chart' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Grafik
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'table' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Tabel
              </button>
            </div>
            
            <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center space-x-2">
              <Download size={20} />
              <span>Export PDF</span>
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Suara</p>
                <p className="text-3xl font-bold text-blue-600">{totalVotes}</p>
              </div>
              <Users className="text-blue-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pemenang</p>
                <p className="text-lg font-bold text-yellow-600 truncate">{winner?.name}</p>
                <p className="text-sm text-gray-500">{winner?.votes} suara</p>
              </div>
              <Trophy className="text-yellow-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Suara Tertinggi</p>
                <p className="text-3xl font-bold text-green-600">{maxVotes}</p>
                <p className="text-sm text-green-600">{getPercentage(maxVotes)}%</p>
              </div>
              <TrendingUp className="text-green-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Kandidat</p>
                <p className="text-3xl font-bold text-purple-600">{candidates.length}</p>
              </div>
              <BarChart3 className="text-purple-500" size={32} />
            </div>
          </div>
        </div>

        {/* Winner Announcement */}
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-2xl p-8 mb-8 text-center">
          <Trophy className="mx-auto mb-4" size={64} />
          <h2 className="text-3xl font-bold mb-2">Selamat!</h2>
          <p className="text-xl mb-4">Ketua OSIS Terpilih 2025</p>
          <div className="bg-white bg-opacity-20 rounded-xl p-6 max-w-md mx-auto">
            <img
              src={winner?.photo}
              alt={winner?.name}
              className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            />
            <h3 className="text-2xl font-bold">{winner?.name}</h3>
            <p className="text-yellow-100">{winner?.class}</p>
            <div className="mt-4 flex items-center justify-center space-x-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{winner?.votes}</p>
                <p className="text-sm text-yellow-100">Suara</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{getPercentage(winner?.votes || 0)}%</p>
                <p className="text-sm text-yellow-100">Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Display */}
        {viewMode === 'chart' ? (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
              Hasil Perolehan Suara
            </h3>
            <div className="space-y-6">
              {sortedCandidates.map((candidate, index) => {
                const percentage = getPercentage(candidate.votes);
                const barWidth = maxVotes > 0 ? (candidate.votes / maxVotes) * 100 : 0;
                
                return (
                  <div key={candidate.id} className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 w-1/3">
                      <div className="text-2xl font-bold w-12 text-center">
                        {getRankIcon(index)}
                      </div>
                      <img
                        src={candidate.photo}
                        alt={candidate.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-800">{candidate.name}</h4>
                        <p className="text-sm text-gray-600">{candidate.class}</p>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {candidate.votes} suara
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          {percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div 
                          className={`h-4 rounded-full transition-all duration-1000 ${
                            index === 0 
                              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                              : index === 1
                              ? 'bg-gradient-to-r from-gray-400 to-gray-500'
                              : index === 2
                              ? 'bg-gradient-to-r from-orange-400 to-orange-500'
                              : 'bg-gradient-to-r from-blue-400 to-blue-500'
                          }`}
                          style={{ width: `${barWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800">Detail Hasil Pemilihan</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Peringkat</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Foto</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Nama</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Kelas</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Suara</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Persentase</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCandidates.map((candidate, index) => (
                    <tr key={candidate.id} className={`border-t border-gray-100 ${
                      index === 0 ? 'bg-yellow-50' : 'hover:bg-gray-50'
                    }`}>
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <span className="text-2xl mr-2">{getRankIcon(index)}</span>
                          <span className="text-lg font-bold text-gray-700">#{index + 1}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <img
                          src={candidate.photo}
                          alt={candidate.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-6 font-semibold text-gray-800">
                        {candidate.name}
                        {index === 0 && (
                          <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
                            PEMENANG
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-gray-600">{candidate.class}</td>
                      <td className="py-4 px-6">
                        <span className="text-2xl font-bold text-blue-600">{candidate.votes}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-lg font-bold text-green-600">
                          {getPercentage(candidate.votes)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Export Options */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Export Hasil</h3>
          <div className="flex flex-wrap gap-4">
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2">
              <Download size={16} />
              <span>Export PDF</span>
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
              <Download size={16} />
              <span>Export Excel</span>
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <Download size={16} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};