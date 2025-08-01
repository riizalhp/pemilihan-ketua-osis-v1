import React from 'react';
import { LogOut, User, Settings } from 'lucide-react';

interface HeaderProps {
  title: string;
  userType: 'student' | 'admin';
  userName?: string;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, userType, userName, onLogout }) => {
  return (
    <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-lg">O</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">{title}</h1>
              <p className="text-red-100 text-sm">Pemilihan Ketua OSIS 2025</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {userName && (
              <div className="flex items-center space-x-2 bg-red-800 bg-opacity-50 px-3 py-2 rounded-lg">
                <User size={16} />
                <span className="text-sm font-medium">{userName}</span>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                  {userType === 'admin' ? 'Admin' : 'Siswa'}
                </span>
              </div>
            )}
            
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 bg-red-800 bg-opacity-50 hover:bg-red-800 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut size={16} />
              <span className="text-sm">Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};