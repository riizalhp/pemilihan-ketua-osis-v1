import React, { useState } from 'react';
import { Vote, Calendar, Users, Shield, Clock } from 'lucide-react';
import { VotingSettings } from '../../types';

interface HomePageProps {
  votingSettings: VotingSettings;
  onLogin: (userType: 'student' | 'admin') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ votingSettings, onLogin }) => {
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');
  
  const { startDate, endDate, studentsVoted, totalStudents, isActive } = votingSettings;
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-2xl">O</span>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold">Pemilihan Ketua OSIS 2025</h1>
              <p className="text-red-100">SMA Negeri 1 Indonesia</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Suaramu, Masa Depan OSIS
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Partisipasi aktif siswa dalam memilih ketua OSIS adalah kunci kemajuan organisasi. 
            Mari bersama-sama menentukan pemimpin yang akan membawa perubahan positif.
          </p>
          
          {/* Status Badge */}
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full text-lg font-semibold mb-8 ${
            isActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-orange-100 text-orange-800'
          }`}>
            <Clock size={20} />
            <span>{isActive ? 'Voting Sedang Berlangsung' : 'Voting Belum Dimulai'}</span>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Statistik Real-time</h3>
            <p className="text-gray-600">Pantau perkembangan partisipasi siswa</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <Users className="text-blue-600 mx-auto mb-4" size={48} />
              <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
              <p className="text-blue-800 font-medium">Total Siswa</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <Vote className="text-green-600 mx-auto mb-4" size={48} />
              <p className="text-3xl font-bold text-green-600">{studentsVoted}</p>
              <p className="text-green-800 font-medium">Sudah Memilih</p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-purple-600 mx-auto mb-4 text-3xl font-bold">{participationRate}%</div>
              <p className="text-purple-800 font-medium">Partisipasi</p>
            </div>
            
            <div className="text-center p-6 bg-red-50 rounded-xl">
              <Shield className="text-red-600 mx-auto mb-4" size={48} />
              <p className="text-lg font-bold text-red-600">Aman</p>
              <p className="text-red-800 font-medium">& Terpercaya</p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Calendar className="text-blue-600 mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Jadwal Pemilihan</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl text-center">
                <p className="text-green-600 font-semibold text-sm uppercase tracking-wide mb-2">
                  Pembukaan Voting
                </p>
                <p className="text-2xl font-bold text-green-800 mb-2">{formatDate(startDate)}</p>
              </div>
              
              <div className="bg-red-50 p-6 rounded-xl text-center">
                <p className="text-red-600 font-semibold text-sm uppercase tracking-wide mb-2">
                  Penutupan Voting
                </p>
                <p className="text-2xl font-bold text-red-800 mb-2">{formatDate(endDate)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Tab Headers */}
              <div className="flex">
                <button
                  onClick={() => setActiveTab('student')}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                    activeTab === 'student'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Login Siswa
                </button>
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                    activeTab === 'admin'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Login Admin
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === 'student' ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="text-blue-600" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Portal Siswa</h3>
                    <p className="text-gray-600 mb-6">
                      Masuk untuk melihat kandidat dan menggunakan hak pilih Anda
                    </p>
                    <button
                      onClick={() => onLogin('student')}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold"
                    >
                      Masuk sebagai Siswa
                    </button>
                    <div className="mt-4 text-sm text-gray-500">
                      <p>Demo: NIS 12345678, Password: siswa123</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="text-red-600" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Portal Admin</h3>
                    <p className="text-gray-600 mb-6">
                      Akses khusus panitia untuk mengelola sistem pemilihan
                    </p>
                    <button
                      onClick={() => onLogin('admin')}
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-6 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 font-semibold"
                    >
                      Masuk sebagai Admin
                    </button>
                    <div className="mt-4 text-sm text-gray-500">
                      <p>Demo: admin, Password: admin123</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Mengapa Sistem Voting Online?
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Platform yang aman, transparan, dan mudah digunakan untuk mendukung demokrasi di sekolah
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={32} />
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Keamanan Terjamin</h4>
              <p className="text-gray-600">
                Sistem enkripsi dan validasi berlapis untuk memastikan integritas setiap suara
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Mudah Digunakan</h4>
              <p className="text-gray-600">
                Interface yang intuitif dan responsif, dapat diakses dari berbagai perangkat
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Vote className="text-purple-600" size={32} />
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Transparan</h4>
              <p className="text-gray-600">
                Hasil real-time dan audit trail lengkap untuk transparansi proses demokrasi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <span className="font-bold text-lg">O</span>
            </div>
            <span className="text-xl font-semibold">OSIS SMA Negeri 1 Indonesia</span>
          </div>
          <p className="text-gray-400 mb-4">
            Sistem Pemilihan Ketua OSIS Online 2025
          </p>
          <div className="text-sm text-gray-500">
            <p>© 2025 SMA Negeri 1 Indonesia. Dibuat dengan ❤️ untuk demokrasi sekolah.</p>
            <p className="mt-2">
              Hubungi panitia jika mengalami kesulitan teknis: osis@sman1indonesia.sch.id
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};