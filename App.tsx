
import React, { useState } from 'react';
import { Screen, UserData } from './types';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import HomeScreen from './screens/HomeScreen';
import AboutScreen from './screens/AboutScreen';
import ProfileScreen from './screens/ProfileScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('LOGIN');
  const [userData, setUserData] = useState<UserData | null>(null);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLogin = () => {
    // In a real app, verify credentials. For demo, just enter.
    setCurrentScreen('HOME');
  };

  const handleSignUp = (data: UserData) => {
    setUserData(data);
    setCurrentScreen('HOME');
  };

  const handleUpdateProfile = (data: UserData) => {
    setUserData(data);
  };

  const handleLogout = () => {
    setUserData(null);
    setCurrentScreen('LOGIN');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'LOGIN':
        return <LoginScreen onNavigate={handleNavigate} onLogin={handleLogin} />;
      case 'SIGNUP':
        return <SignUpScreen onNavigate={handleNavigate} onSignUp={handleSignUp} />;
      case 'HOME':
        return <HomeScreen userData={userData} onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'ABOUT':
        return <AboutScreen onNavigate={handleNavigate} />;
      case 'PROFILE':
        return (
          <ProfileScreen 
            userData={userData} 
            onNavigate={handleNavigate} 
            onUpdateProfile={handleUpdateProfile} 
          />
        );
      default:
        return <LoginScreen onNavigate={handleNavigate} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased text-slate-900 selection:bg-red-100 selection:text-red-900">
      {renderScreen()}
    </div>
  );
};

export default App;
