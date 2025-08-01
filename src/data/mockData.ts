import { Student, Candidate, Admin, VotingSettings } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    nis: '12345678',
    name: 'Ahmad Rizki Pratama',
    class: 'XI IPA 1',
    email: 'ahmad.rizki@email.com',
    hasVoted: false
  },
  {
    id: '2',
    nis: '12345679',
    name: 'Siti Nurhaliza',
    class: 'XI IPS 2',
    email: 'siti.nurhaliza@email.com',
    hasVoted: true,
    votedAt: new Date('2025-01-15T10:30:00')
  },
  {
    id: '3',
    nis: '12345680',
    name: 'Budi Santoso',
    class: 'XI IPA 3',
    email: 'budi.santoso@email.com',
    hasVoted: false
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Arya Wijaya Kusuma',
    class: 'XI IPA 1',
    photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    vision: 'Mewujudkan OSIS yang inklusif, inovatif, dan berintegritas tinggi untuk kemajuan sekolah bersama.',
    mission: [
      'Meningkatkan partisipasi siswa dalam kegiatan OSIS melalui program yang menarik dan bermanfaat',
      'Menciptakan sistem komunikasi yang transparan antara pengurus OSIS dengan seluruh siswa',
      'Mengembangkan program kewirausahaan siswa untuk meningkatkan kreativitas dan kemandirian',
      'Menjalin kerjasama dengan alumni dan pihak eksternal untuk mendukung program sekolah',
      'Memperkuat budaya gotong royong dan toleransi di lingkungan sekolah'
    ],
    votes: 45
  },
  {
    id: '2',
    name: 'Putri Maharani Sari',
    class: 'XI IPS 2',
    photo: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400',
    vision: 'Membangun OSIS yang demokratis dan responsif terhadap aspirasi siswa untuk menciptakan lingkungan sekolah yang harmonis.',
    mission: [
      'Membentuk wadah aspirasi siswa yang lebih efektif dan mudah diakses',
      'Mengoptimalkan peran OSIS dalam pengembangan minat dan bakat siswa',
      'Menyelenggarakan program sosial dan lingkungan secara berkelanjutan',
      'Meningkatkan prestasi sekolah melalui kompetisi akademik dan non-akademik',
      'Memperkuat hubungan antar siswa lintas kelas dan jurusan'
    ],
    votes: 38
  },
  {
    id: '3',
    name: 'Muhammad Fajar Sidiq',
    class: 'XI MIPA 3',
    photo: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400',
    vision: 'Menjadikan OSIS sebagai pioneer dalam menciptakan generasi muda yang berkarakter, kreatif, dan berprestasi.',
    mission: [
      'Mengembangkan program digital literacy untuk mendukung pembelajaran abad 21',
      'Menciptakan event-event kreatif yang dapat mengasah kemampuan siswa',
      'Membangun sistem mentoring antar siswa untuk saling mendukung',
      'Mengintegrasikan teknologi dalam setiap kegiatan OSIS',
      'Mengembangkan program peduli lingkungan dan sustainable living'
    ],
    votes: 32
  }
];

export const mockAdmin: Admin = {
  id: '1',
  username: 'admin',
  email: 'admin@osis.sch.id'
};

export const mockVotingSettings: VotingSettings = {
  isActive: true,
  startDate: new Date('2025-01-15T08:00:00'),
  endDate: new Date('2025-01-16T15:00:00'),
  totalStudents: 450,
  studentsVoted: 115
};