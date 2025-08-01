import React from 'react';
import { Users, Vote, TrendingUp, Clock, UserCheck, UserX, Calendar, Settings } from 'lucide-react';
import { VotingSettings, Candidate } from '../../types';

interface AdminDashboardProps {
  candidates: Candidate[];
  votingSettings: VotingSettings;
  onNavigate: (route: 'candidates' | 'students' | 'results' | 'settings') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  candidates,
  votingSettings,
  onNavigate
}) => {
  const { totalStudents, studentsVoted, isActive, startDate, endDate } = votingSettings;
  const participationRate = ((studentsVoted / totalStudents) * 100).toFixed(1);
  const studentsNotVoted = totalStudents - studentsVoted;
  const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Admin</h1>
          <p className="text-gray-600">Kelola sistem pemilihan ketua OSIS 2025</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Siswa</p>
                <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
              </div>
              <Users className="text-blue-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Sudah Memilih</p>
                <p className="text-3xl font-bold text-green-600">{studentsVoted}</p>
                <p className="text-sm text-green-600">{participationRate}%</p>
              </div>
              <UserCheck className="text-green-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Belum Memilih</p>
                <p className="text-3xl font-bold text-orange-600">{studentsNotVoted}</p>
              </div>
              <UserX className="text-orange-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Suara</p>
                <p className="text-3xl font-bold text-red-600">{totalVotes}</p>
              </div>
              <Vote className="text-red-500" size={40} />
            </div>
          </div>
        </div>

        {/* Voting Status */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${
            isActive ? 'border-green-500' : 'border-red-500'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Status Voting</h3>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                isActive 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {isActive ? 'AKTIF' : 'TIDAK AKTIF'}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Mulai:</span>
                <span className="font-medium">{formatDate(startDate)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Berakhir:</span>
                <span className="font-medium">{formatDate(endDate)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Partisipasi Real-time</h3>
              <TrendingUp className="text-purple-500" size={24} />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tingkat Partisipasi:</span>
                <span className="font-bold text-purple-600">{participationRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-purple-700 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${participationRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Results */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h3 className="text-xl font-semibold mb-6">Hasil Sementara</h3>
          <div className="space-y-4">
            {candidates
              .sort((a, b) => b.votes - a.votes)
              .map((candidate, index) => {
                const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(1) : '0';
                return (
                  <div key={candidate.id} className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                      index === 0 ? 'bg-yellow-500' : 
                      index === 1 ? 'bg-gray-400' : 
                      index === 2 ? 'bg-orange-500' : 'bg-gray-300'
                    }`}>
                      {index + 1}
                    </div>
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <div>
                          <p className="font-semibold">{candidate.name}</p>
                          <p className="text-sm text-gray-600">{candidate.class}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">{candidate.votes}</p>
                          <p className="text-sm text-gray-600">{percentage}%</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-red-600 to-red-700 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('candidates')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left border-2 border-transparent hover:border-blue-200"
          >
            <Users className="text-blue-600 mb-3" size={32} />
            <h3 className="font-semibold text-gray-800 mb-2">Kelola Kandidat</h3>
            <p className="text-sm text-gray-600">Tambah, edit, atau hapus kandidat</p>
          </button>

          <button
            onClick={() => onNavigate('students')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left border-2 border-transparent hover:border-green-200"
          >
            <UserCheck className="text-green-600 mb-3" size={32} />
            <h3 className="font-semibold text-gray-800 mb-2">Kelola Siswa</h3>
            <p className="text-sm text-gray-600">Daftar siswa dan status voting</p>
          </button>

          <button
            onClick={() => onNavigate('results')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left border-2 border-transparent hover:border-purple-200"
          >
            <TrendingUp className="text-purple-600 mb-3" size={32} />
            <h3 className="font-semibold text-gray-800 mb-2">Hasil Lengkap</h3>
            <p className="text-sm text-gray-600">Lihat dan ekspor hasil pemilihan</p>
          </button>

          <button
            onClick={() => onNavigate('settings')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left border-2 border-transparent hover:border-orange-200"
          >
            <Settings className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-gray-800 mb-2">Pengaturan</h3>
            <p className="text-sm text-gray-600">Konfigurasi sistem voting</p>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Clock className="mr-2 text-gray-600" size={24} />
            Aktivitas Terbaru
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className="text-sm text-green-800">
                Siti Nurhaliza (XI IPS 2) baru saja memberikan suara - 5 menit yang lalu
              </p>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-blue-800">
                Data kandidat Muhammad Fajar Sidiq diperbarui - 1 jam yang lalu
              </p>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <p className="text-sm text-purple-800">
                Pengaturan jadwal voting diperbarui - 2 jam yang lalu
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};