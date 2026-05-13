import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize on load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // We assume token might contain payload data, otherwise we rely on user object cached or refetched.
        // Or if standard token:
        let userData = JSON.parse(localStorage.getItem('user'));
        if (!userData) {
           userData = { email: decoded.email, id: decoded.userId || decoded.id, name: decoded.name || 'User' };
        }
        setUser(userData);
      } catch (error) {
        console.error("Invalid token found in local storage", error);
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    } else {
      // Decode if user data wasn't explicitly returned
      const decoded = jwtDecode(token);
      const builtUser = { email: decoded.email, id: decoded.userId || decoded.id, name: decoded.name || 'User' };
      localStorage.setItem('user', JSON.stringify(builtUser));
      setUser(builtUser);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
