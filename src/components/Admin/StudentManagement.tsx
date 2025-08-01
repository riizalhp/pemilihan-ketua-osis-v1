import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Download, UserCheck, UserX, RotateCcw } from 'lucide-react';
import { Student } from '../../types';

interface StudentManagementProps {
  students: Student[];
  onBack: () => void;
  onResetPassword: (studentId: string) => void;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({
  students,
  onBack,
  onResetPassword
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'voted' | 'not-voted'>('all');

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.nis.includes(searchTerm) ||
                         student.class.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'voted' && student.hasVoted) ||
                         (filterStatus === 'not-voted' && !student.hasVoted);
    
    return matchesSearch && matchesFilter;
  });

  const totalStudents = students.length;
  const votedStudents = students.filter(s => s.hasVoted).length;
  const notVotedStudents = totalStudents - votedStudents;
  const participationRate = ((votedStudents / totalStudents) * 100).toFixed(1);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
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
              <h1 className="text-3xl font-bold text-gray-800">Manajemen Siswa</h1>
              <p className="text-gray-600">Kelola data siswa dan status voting</p>
            </div>
          </div>
          
          <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center space-x-2">
            <Download size={20} />
            <span>Export Data</span>
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Siswa</p>
                <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
              </div>
              <UserCheck className="text-blue-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Sudah Memilih</p>
                <p className="text-3xl font-bold text-green-600">{votedStudents}</p>
              </div>
              <UserCheck className="text-green-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Belum Memilih</p>
                <p className="text-3xl font-bold text-orange-600">{notVotedStudents}</p>
              </div>
              <UserX className="text-orange-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Partisipasi</p>
                <p className="text-3xl font-bold text-purple-600">{participationRate}%</p>
              </div>
              <div className="text-purple-500">
                <div className="w-8 h-8 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari nama, NIS, atau kelas..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Semua Status</option>
                <option value="voted">Sudah Memilih</option>
                <option value="not-voted">Belum Memilih</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600">
              Menampilkan {filteredStudents.length} dari {totalStudents} siswa
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">NIS</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Nama</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Kelas</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Waktu Vote</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-mono text-sm">{student.nis}</td>
                    <td className="py-4 px-6 font-semibold text-gray-800">{student.name}</td>
                    <td className="py-4 px-6 text-gray-600">{student.class}</td>
                    <td className="py-4 px-6 text-gray-600 text-sm">{student.email}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        student.hasVoted 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {student.hasVoted ? 'Sudah Memilih' : 'Belum Memilih'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {student.votedAt ? formatDate(student.votedAt) : '-'}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => onResetPassword(student.id)}
                        className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-200 transition-colors"
                        title="Reset Password"
                      >
                        <RotateCcw size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada siswa ditemukan</p>
            <p className="text-gray-400">Coba ubah kriteria pencarian atau filter</p>
          </div>
        )}

        {/* Import Section */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Import Data Siswa</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <p className="text-gray-600 mb-4">Upload file Excel dengan data siswa baru</p>
            <div className="flex items-center justify-center space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Pilih File Excel
              </button>
              <a 
                href="#" 
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Download Template Excel
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};