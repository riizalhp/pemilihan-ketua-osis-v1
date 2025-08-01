import React, { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { LoginForm } from './components/Auth/LoginForm';
import { HomePage } from './components/Public/HomePage';
import { StudentDashboard } from './components/Student/StudentDashboard';
import { CandidatesList } from './components/Student/CandidatesList';
import { CandidateDetail } from './components/Student/CandidateDetail';
import { VotingPage } from './components/Student/VotingPage';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { CandidateManagement } from './components/Admin/CandidateManagement';
import { StudentManagement } from './components/Admin/StudentManagement';
import { VotingResults } from './components/Admin/VotingResults';
import { mockStudents, mockCandidates, mockAdmin, mockVotingSettings } from './data/mockData';
import { Student, Candidate, Admin, VotingSettings } from './types';
import { isVotingActive } from './utils/auth';

type AppState = 
  | { type: 'home' }
  | { type: 'login'; userType: 'student' | 'admin' }
  | { type: 'student-dashboard'; student: Student }
  | { type: 'student-candidates'; student: Student }
  | { type: 'candidate-detail'; student: Student; candidateId: string }
  | { type: 'voting'; student: Student }
  | { type: 'admin-dashboard'; admin: Admin }
  | { type: 'admin-candidates'; admin: Admin }
  | { type: 'admin-students'; admin: Admin }
  | { type: 'admin-results'; admin: Admin };

function App() {
  const [appState, setAppState] = useState<AppState>({ type: 'home' });
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [votingSettings, setVotingSettings] = useState<VotingSettings>(mockVotingSettings);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update vote counts (simulation)
      setCandidates(prev => prev.map(candidate => ({
        ...candidate,
        votes: candidate.votes + Math.floor(Math.random() * 2)
      })));
      
      // Update participation count
      setVotingSettings(prev => ({
        ...prev,
        studentsVoted: prev.studentsVoted + Math.floor(Math.random() * 1)
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (userType: 'student' | 'admin', credentials: { identifier: string; password: string }) => {
    // Simulate authentication
    if (userType === 'student') {
      const student = students.find(s => 
        (s.nis === credentials.identifier || s.email === credentials.identifier) &&
        credentials.password === 'siswa123'
      );
      
      if (student) {
        setAppState({ type: 'student-dashboard', student });
        return true;
      }
    } else {
      if ((credentials.identifier === 'admin' || credentials.identifier === mockAdmin.email) &&
          credentials.password === 'admin123') {
        setAppState({ type: 'admin-dashboard', admin: mockAdmin });
        return true;
      }
    }
    return false;
  };

  const handleVote = async (studentId: string, candidateId: string) => {
    if (!isVotingActive(votingSettings)) {
      return false;
    }

    // Update student voting status
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, hasVoted: true, votedAt: new Date() }
        : student
    ));

    // Update candidate vote count
    setCandidates(prev => prev.map(candidate =>
      candidate.id === candidateId
        ? { ...candidate, votes: candidate.votes + 1 }
        : candidate
    ));

    // Update voting settings
    setVotingSettings(prev => ({
      ...prev,
      studentsVoted: prev.studentsVoted + 1
    }));

    return true;
  };

  const handleCandidateManagement = {
    add: (candidate: Omit<Candidate, 'id' | 'votes'>) => {
      const newCandidate: Candidate = {
        ...candidate,
        id: Date.now().toString(),
        votes: 0
      };
      setCandidates(prev => [...prev, newCandidate]);
    },
    update: (id: string, updates: Partial<Candidate>) => {
      setCandidates(prev => prev.map(candidate =>
        candidate.id === id ? { ...candidate, ...updates } : candidate
      ));
    },
    delete: (id: string) => {
      setCandidates(prev => prev.filter(candidate => candidate.id !== id));
    }
  };

  const handleLogout = () => {
    setAppState({ type: 'home' });
  };

  const currentStudent = appState.type.startsWith('student') ? (appState as any).student : null;
  const currentAdmin = appState.type.startsWith('admin') ? (appState as any).admin : null;

  const renderContent = () => {
    switch (appState.type) {
      case 'home':
        return (
          <HomePage
            votingSettings={votingSettings}
            onLogin={(userType) => setAppState({ type: 'login', userType })}
          />
        );

      case 'login':
        return (
          <LoginForm
            userType={appState.userType}
            onLogin={(credentials) => handleLogin(appState.userType, credentials)}
          />
        );

      case 'student-dashboard':
        return (
          <>
            <Header
              title="Dashboard Siswa"
              userType="student"
              userName={appState.student.name}
              onLogout={handleLogout}
            />
            <StudentDashboard
              student={appState.student}
              votingSettings={votingSettings}
              onNavigate={(route) => {
                if (route === 'candidates') {
                  setAppState({ type: 'student-candidates', student: appState.student });
                } else if (route === 'vote') {
                  setAppState({ type: 'voting', student: appState.student });
                }
              }}
            />
          </>
        );

      case 'student-candidates':
        return (
          <>
            <Header
              title="Daftar Kandidat"
              userType="student"
              userName={appState.student.name}
              onLogout={handleLogout}
            />
            <CandidatesList
              candidates={candidates}
              onBack={() => setAppState({ type: 'student-dashboard', student: appState.student })}
              onViewDetails={(candidateId) => 
                setAppState({ type: 'candidate-detail', student: appState.student, candidateId })
              }
            />
          </>
        );

      case 'candidate-detail':
        const candidate = candidates.find(c => c.id === appState.candidateId);
        if (!candidate) {
          setAppState({ type: 'student-candidates', student: appState.student });
          return null;
        }
        return (
          <>
            <Header
              title="Detail Kandidat"
              userType="student"
              userName={appState.student.name}
              onLogout={handleLogout}
            />
            <CandidateDetail
              candidate={candidate}
              onBack={() => setAppState({ type: 'student-candidates', student: appState.student })}
            />
          </>
        );

      case 'voting':
        return (
          <>
            <Header
              title="Pemungutan Suara"
              userType="student"
              userName={appState.student.name}
              onLogout={handleLogout}
            />
            <VotingPage
              candidates={candidates}
              hasVoted={appState.student.hasVoted}
              onBack={() => setAppState({ type: 'student-dashboard', student: appState.student })}
              onVote={async (candidateId) => {
                const success = await handleVote(appState.student.id, candidateId);
                if (success) {
                  // Update the current student state
                  const updatedStudent = { ...appState.student, hasVoted: true, votedAt: new Date() };
                  setAppState({ type: 'voting', student: updatedStudent });
                }
                return success;
              }}
            />
          </>
        );

      case 'admin-dashboard':
        return (
          <>
            <Header
              title="Dashboard Admin"
              userType="admin"
              userName="Administrator"
              onLogout={handleLogout}
            />
            <AdminDashboard
              candidates={candidates}
              votingSettings={votingSettings}
              onNavigate={(route) => {
                setAppState({ type: `admin-${route}` as any, admin: appState.admin });
              }}
            />
          </>
        );

      case 'admin-candidates':
        return (
          <>
            <Header
              title="Manajemen Kandidat"
              userType="admin"
              userName="Administrator"
              onLogout={handleLogout}
            />
            <CandidateManagement
              candidates={candidates}
              onBack={() => setAppState({ type: 'admin-dashboard', admin: appState.admin })}
              onAddCandidate={handleCandidateManagement.add}
              onUpdateCandidate={handleCandidateManagement.update}
              onDeleteCandidate={handleCandidateManagement.delete}
            />
          </>
        );

      case 'admin-students':
        return (
          <>
            <Header
              title="Manajemen Siswa"
              userType="admin"
              userName="Administrator"
              onLogout={handleLogout}
            />
            <StudentManagement
              students={students}
              onBack={() => setAppState({ type: 'admin-dashboard', admin: appState.admin })}
              onResetPassword={(studentId) => {
                // Simulate password reset
                console.log('Password reset for student:', studentId);
              }}
            />
          </>
        );

      case 'admin-results':
        const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0);
        return (
          <>
            <Header
              title="Hasil Pemilihan"
              userType="admin"
              userName="Administrator"
              onLogout={handleLogout}
            />
            <VotingResults
              candidates={candidates}
              totalVotes={totalVotes}
              onBack={() => setAppState({ type: 'admin-dashboard', admin: appState.admin })}
            />
          </>
        );

      default:
        return <HomePage votingSettings={votingSettings} onLogin={(userType) => setAppState({ type: 'login', userType })} />;
    }
  };

  return (
    <div className="App">
      {renderContent()}
    </div>
  );
}

export default App;