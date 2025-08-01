export const validateNIS = (nis: string): boolean => {
  return /^\d{8}$/.test(nis);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const hashPassword = (password: string): string => {
  // Simple hash simulation - in production use proper hashing
  return btoa(password);
};

export const verifyPassword = (password: string, hash: string): boolean => {
  return btoa(password) === hash;
};

export const generateSessionToken = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export const isVotingActive = (settings: { isActive: boolean; startDate: Date; endDate: Date }): boolean => {
  const now = new Date();
  return settings.isActive && now >= settings.startDate && now <= settings.endDate;
};