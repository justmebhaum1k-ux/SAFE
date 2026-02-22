
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Screen } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-2xl font-bold text-red-600 mb-2 tracking-tight">SAFE</h1>
        <p className="text-gray-500 font-medium">Secure Alert & Fast Emergency</p>
      </div>

      <div className="w-full space-y-2">
        <Input 
          placeholder="Email Address" 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input 
          placeholder="Password" 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="w-full mt-6 space-y-3">
        <Button onClick={onLogin}>Login</Button>
        <Button variant="outline" onClick={() => onNavigate('SIGNUP')}>Sign Up</Button>
        <div className="py-2 flex items-center gap-4">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">OR</span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>
        <Button variant="ghost" onClick={onLogin}>Demo Version</Button>
      </div>

      <p className="mt-12 text-xs text-gray-400 text-center">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};

export default LoginScreen;
