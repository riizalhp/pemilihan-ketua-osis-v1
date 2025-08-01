import React, { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, Eye, Upload, Save, X } from 'lucide-react';
import { Candidate } from '../../types';

interface CandidateManagementProps {
  candidates: Candidate[];
  onBack: () => void;
  onAddCandidate: (candidate: Omit<Candidate, 'id' | 'votes'>) => void;
  onUpdateCandidate: (id: string, candidate: Partial<Candidate>) => void;
  onDeleteCandidate: (id: string) => void;
}

export const CandidateManagement: React.FC<CandidateManagementProps> = ({
  candidates,
  onBack,
  onAddCandidate,
  onUpdateCandidate,
  onDeleteCandidate
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    photo: '',
    vision: '',
    mission: [''],
    campaign_video: '',
    campaign_poster: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      class: '',
      photo: '',
      vision: '',
      mission: [''],
      campaign_video: '',
      campaign_poster: ''
    });
  };

  const handleEdit = (candidate: Candidate) => {
    setEditingCandidate(candidate.id);
    setFormData({
      name: candidate.name,
      class: candidate.class,
      photo: candidate.photo,
      vision: candidate.vision,
      mission: [...candidate.mission],
      campaign_video: candidate.campaign_video || '',
      campaign_poster: candidate.campaign_poster || ''
    });
    setShowAddForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const candidateData = {
      ...formData,
      mission: formData.mission.filter(m => m.trim() !== '')
    };

    if (editingCandidate) {
      onUpdateCandidate(editingCandidate, candidateData);
      setEditingCandidate(null);
    } else {
      onAddCandidate(candidateData);
    }
    
    setShowAddForm(false);
    resetForm();
  };

  const addMissionField = () => {
    setFormData(prev => ({
      ...prev,
      mission: [...prev.mission, '']
    }));
  };

  const updateMission = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      mission: prev.mission.map((item, i) => i === index ? value : item)
    }));
  };

  const removeMission = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mission: prev.mission.filter((_, i) => i !== index)
    }));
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
              <h1 className="text-3xl font-bold text-gray-800">Manajemen Kandidat</h1>
              <p className="text-gray-600">Kelola data kandidat ketua OSIS</p>
            </div>
          </div>
          
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingCandidate(null);
              resetForm();
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Tambah Kandidat</span>
          </button>
        </div>

        {/* Candidates Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">No.</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Foto</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Nama</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Kelas</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Suara</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate, index) => (
                  <tr key={candidate.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <img
                        src={candidate.photo}
                        alt={candidate.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-800">{candidate.name}</td>
                    <td className="py-4 px-6 text-gray-600">{candidate.class}</td>
                    <td className="py-4 px-6">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                        {candidate.votes}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(candidate)}
                          className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDeleteCandidate(candidate.id)}
                          className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800">
                    {editingCandidate ? 'Edit Kandidat' : 'Tambah Kandidat Baru'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingCandidate(null);
                      resetForm();
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kelas *
                    </label>
                    <input
                      type="text"
                      value={formData.class}
                      onChange={(e) => setFormData(prev => ({ ...prev, class: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Contoh: XI IPA 1"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL Foto Profil *
                  </label>
                  <input
                    type="url"
                    value={formData.photo}
                    onChange={(e) => setFormData(prev => ({ ...prev, photo: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/photo.jpg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visi *
                  </label>
                  <textarea
                    value={formData.vision}
                    onChange={(e) => setFormData(prev => ({ ...prev, vision: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Misi *
                    </label>
                    <button
                      type="button"
                      onClick={addMissionField}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      + Tambah Misi
                    </button>
                  </div>
                  <div className="space-y-2">
                    {formData.mission.map((mission, index) => (
                      <div key={index} className="flex space-x-2">
                        <input
                          type="text"
                          value={mission}
                          onChange={(e) => updateMission(index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder={`Misi ${index + 1}`}
                          required
                        />
                        {formData.mission.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMission(index)}
                            className="text-red-600 hover:text-red-700 p-2"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL Video Kampanye (Opsional)
                    </label>
                    <input
                      type="url"
                      value={formData.campaign_video}
                      onChange={(e) => setFormData(prev => ({ ...prev, campaign_video: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL Poster Kampanye (Opsional)
                    </label>
                    <input
                      type="url"
                      value={formData.campaign_poster}
                      onChange={(e) => setFormData(prev => ({ ...prev, campaign_poster: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://example.com/poster.jpg"
                    />
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingCandidate(null);
                      resetForm();
                    }}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Save size={20} />
                    <span>{editingCandidate ? 'Update' : 'Simpan'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};