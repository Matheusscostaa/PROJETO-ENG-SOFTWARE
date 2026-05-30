import React, { useState } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login'); 
  const [username, setUsername] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true); // Controla o tema dinâmico

  const handleLoginSuccess = (name) => {
    setUsername(name);
    setCurrentScreen('dashboard');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode); // Inverte entre Modo Claro e Escuro
  };

  // Se o usuário já logou, exibe a Dashboard com suporte ao tema
  if (currentScreen !== 'login') {
    return (
      <DashboardScreen 
        username={username} 
        initialScreen={currentScreen} 
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onLogout={() => setCurrentScreen('login')} 
      />
    );
  }

  // Passa as propriedades de tema para o Login original funcionar
  return (
    <LoginScreen 
      onLoginSuccess={handleLoginSuccess} 
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    />
  );
}