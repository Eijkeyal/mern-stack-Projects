/* eslint-disable react-refresh/only-export-components -- provider and hook belong together */

import { createContext, useContext, useState} from "react";

/**
 * Step 3 — hold the token in state (reading any saved one back from
 * localStorage), write `login` and `logout`, and pass an object
 * { token, isLoggedIn, login, logout } as the provider's `value`.
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
   const [token, setToken] = useState(() => localStorage.getItem("token"));
     function login(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }
   const value = { token, isLoggedIn: token !== null, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
