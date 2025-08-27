import { createContext, useState, useContext } from 'react';

const AppContext = createContext();                                          // Créer le contexte

export function useAppContext() {                                            // Créer un custom hook pour utiliser le contexte plus facilement
  return useContext(AppContext);
}

export function AppProvider({ children }) {                                  // Créer le provider
  const [AuthOpen , setAuthOpen ] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [userConnected, setUserConnected] = useState(false);

  const value = {                                                           // La valeur fournie au provider doit être un objet
    AuthOpen,
    setAuthOpen,
    isLogin, 
    setIsLogin,
    userConnected, 
    setUserConnected
  };

  return (
    <AppContext.Provider value={ value }>
      {children}
    </AppContext.Provider>
  );
}