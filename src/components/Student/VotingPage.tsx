import React, { useState } from 'react';
import { ArrowLeft, Vote, CheckCircle, AlertTriangle } from 'lucide-react';
import { Candidate } from '../../types';

interface VotingPageProps {
  candidates: Candidate[];
  onBack: () => void;
  onVote: (candidateId: string) => Promise<boolean>;
  hasVoted: boolean;
}

export const VotingPage: React.FC<VotingPageProps> = ({
  candidates,
  onBack,
  onVote,
  hasVoted
}) => {
  const [selectedCandidate, setSelectedCandidate] = useState<string>('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voteSuccess, setVoteSuccess] = useState(false);

  const handleVoteSubmit = async () => {
    if (!selectedCandidate) return;

    setIsSubmitting(true);
    try {
      const success = await onVote(selectedCandidate);
      if (success) {
        setVoteSuccess(true);
        setShowConfirmation(false);
      }
    } catch (error) {
      console.error('Error submitting vote:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (hasVoted || voteSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4 text-center">
          <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Terima Kasih!</h2>
          <p className="text-gray-600 mb-6">
            Suara Anda telah berhasil dicatat. Terima kasih telah berpartisipasi dalam pemilihan ketua OSIS.
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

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
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Pemungutan Suara</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pilih kandidat ketua OSIS pilihan Anda. Pastikan pilihan sudah tepat karena suara hanya dapat diberikan sekali.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-yellow-800 mb-2">Perhatian Penting:</h3>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Setiap siswa hanya dapat memilih satu kali</li>
                <li>• Pilihan yang sudah dikonfirmasi tidak dapat diubah</li>
                <li>• Pastikan identitas kandidat sudah benar sebelum mengkonfirmasi</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Voting Form */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Pilih Kandidat Anda</h2>
          
          <div className="space-y-4 mb-8">
            {candidates.map((candidate) => (
              <label
                key={candidate.id}
                className={`block p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  selectedCandidate === candidate.id
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <input
                    type="radio"
                    name="candidate"
                    value={candidate.id}
                    checked={selectedCandidate === candidate.id}
                    onChange={(e) => setSelectedCandidate(e.target.value)}
                    className="w-5 h-5 text-red-600"
                  />
                  <img
                    src={candidate.photo}
                    alt={candidate.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-gray-800">{candidate.name}</h3>
                    <p className="text-gray-600">{candidate.class}</p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{candidate.vision}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {candidate.id}
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={() => setShowConfirmation(true)}
            disabled={!selectedCandidate}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-6 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold"
          >
            <Vote size={24} />
            <span>Kirim Suara</span>
          </button>
        </div>

        {/* Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Vote className="text-red-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Konfirmasi Pilihan</h3>
                <p className="text-gray-600 mb-2">Anda yakin ingin memilih:</p>
                
                {selectedCandidate && (
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={candidates.find(c => c.id === selectedCandidate)?.photo}
                        alt="Candidate"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">
                          {candidates.find(c => c.id === selectedCandidate)?.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {candidates.find(c => c.id === selectedCandidate)?.class}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-sm text-red-600 mb-6 font-medium">
                  Pilihan ini tidak dapat diubah setelah dikonfirmasi!
                </p>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                    disabled={isSubmitting}
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleVoteSubmit}
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Mengirim...</span>
                      </div>
                    ) : (
                      'Ya, Konfirmasi'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};