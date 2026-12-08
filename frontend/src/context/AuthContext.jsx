import { createContext, useState } from 'react';

export const AuthContext = createContext(null);

// Read saved auth session from localStorage on initial load
const getStoredAuth = () => {
  try {
    const saved = localStorage.getItem('swiftparcel_auth');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const stored = getStoredAuth();
  const [customer, setCustomer] = useState(stored?.customer || null);
  const [token, setToken] = useState(stored?.token || null);
  const [role, setRole] = useState(stored?.role || null);

  // Save user session in state and localStorage
  const login = (newCustomer, newToken, newRole) => {
    setCustomer(newCustomer);
    setToken(newToken);
    setRole(newRole);
    localStorage.setItem(
      'swiftparcel_auth',
      JSON.stringify({ customer: newCustomer, token: newToken, role: newRole })
    );
  };

  // Clear user session from state and localStorage
  const logout = () => {
    setCustomer(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('swiftparcel_auth');
  };

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
