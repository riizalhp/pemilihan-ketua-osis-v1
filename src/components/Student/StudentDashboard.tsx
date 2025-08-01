import React from 'react';
import { User, Vote, Clock, CheckCircle, Users, Calendar } from 'lucide-react';
import { Student, VotingSettings } from '../../types';

interface StudentDashboardProps {
  student: Student;
  votingSettings: VotingSettings;
  onNavigate: (route: 'candidates' | 'vote') => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  votingSettings,
  onNavigate
}) => {
  const { isActive, startDate, endDate, studentsVoted, totalStudents } = votingSettings;
  const participationRate = ((studentsVoted / totalStudents) * 100).toFixed(1);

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
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Selamat datang, {student.name}!</h1>
              <p className="text-blue-100 text-lg">{student.class} - NIS: {student.nis}</p>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Voting Status */}
          <div className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${
            student.hasVoted ? 'border-green-500' : 'border-orange-500'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Status Voting</h3>
                <p className={`text-2xl font-bold ${
                  student.hasVoted ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {student.hasVoted ? 'Sudah Memilih' : 'Belum Memilih'}
                </p>
                {student.hasVoted && student.votedAt && (
                  <p className="text-sm text-gray-500 mt-1">
                    {formatDate(student.votedAt)}
                  </p>
                )}
              </div>
              {student.hasVoted ? (
                <CheckCircle className="text-green-500" size={40} />
              ) : (
                <Clock className="text-orange-500" size={40} />
              )}
            </div>
          </div>

          {/* Participation */}
          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Partisipasi</h3>
                <p className="text-2xl font-bold text-blue-600">{participationRate}%</p>
                <p className="text-sm text-gray-500">{studentsVoted} dari {totalStudents} siswa</p>
              </div>
              <Users className="text-blue-500" size={40} />
            </div>
          </div>

          {/* Time Status */}
          <div className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${
            isActive ? 'border-green-500' : 'border-red-500'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Status Waktu</h3>
                <p className={`text-2xl font-bold ${
                  isActive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {isActive ? 'Aktif' : 'Tidak Aktif'}
                </p>
              </div>
              <Calendar className={isActive ? 'text-green-500' : 'text-red-500'} size={40} />
            </div>
          </div>
        </div>

        {/* Schedule Information */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Calendar className="mr-2 text-red-600" size={24} />
            Jadwal Pemilihan
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-600 font-medium">Mulai</p>
              <p className="text-lg font-semibold text-green-800">{formatDate(startDate)}</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-red-600 font-medium">Berakhir</p>
              <p className="text-lg font-semibold text-red-800">{formatDate(endDate)}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onNavigate('candidates')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border-2 border-transparent hover:border-blue-200 text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Lihat Kandidat</h3>
                <p className="text-gray-600">Pelajari visi dan misi setiap kandidat ketua OSIS</p>
              </div>
              <Users className="text-blue-600" size={40} />
            </div>
          </button>

          <button
            onClick={() => onNavigate('vote')}
            disabled={student.hasVoted || !isActive}
            className={`rounded-xl p-6 shadow-sm transition-all text-left border-2 ${
              student.hasVoted || !isActive
                ? 'bg-gray-100 border-gray-200 cursor-not-allowed'
                : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 border-transparent'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {student.hasVoted ? 'Sudah Memilih' : 'Mulai Memilih'}
                </h3>
                <p className={student.hasVoted || !isActive ? 'text-gray-500' : 'text-red-100'}>
                  {student.hasVoted 
                    ? 'Terima kasih telah berpartisipasi'
                    : !isActive 
                    ? 'Voting belum dimulai atau sudah berakhir'
                    : 'Gunakan hak pilih Anda untuk memilih ketua OSIS'
                  }
                </p>
              </div>
              <Vote className={student.hasVoted || !isActive ? 'text-gray-400' : 'text-white'} size={40} />
            </div>
          </button>
        </div>

        {/* Information */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h4 className="font-semibold text-blue-800 mb-2">Informasi Penting:</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Setiap siswa hanya dapat memilih satu kali</li>
            <li>• Pastikan pilihan Anda sudah tepat sebelum mengkonfirmasi</li>
            <li>• Hasil pemilihan akan diumumkan setelah periode voting berakhir</li>
            <li>• Hubungi panitia jika mengalami kesulitan teknis</li>
          </ul>
        </div>
      </div>
    </div>
  );
};