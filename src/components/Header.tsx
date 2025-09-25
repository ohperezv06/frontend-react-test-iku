import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Header: React.FC = () => {
  const { userEmail, logout } = useAuth();

  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between text-ikusi-text">
        <div className="flex items-center gap-3">
          <div className="text-lg font-semibold">Ikusi</div>
          <span className="hidden md:inline text-sm text-gray-500">Frontend test (React)</span>
        </div>

        <div className="flex items-center gap-3">
          {userEmail && <div className="text-sm text-gray-700">{userEmail}</div>}
          <button
            onClick={logout}
            className="px-3 py-1 border border-ikusi-green text-ikusi-green rounded hover:border-ikusi-green-dark hover:text-ikusi-green-dark transition"
            aria-label="Cerrar sesión"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
