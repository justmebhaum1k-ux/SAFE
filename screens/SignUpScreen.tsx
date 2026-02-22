
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Screen, UserData } from '../types';

interface SignUpScreenProps {
  onNavigate: (screen: Screen) => void;
  onSignUp: (data: UserData) => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ onNavigate, onSignUp }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    emergencyContact: ''
  });

  const handleChange = (field: keyof UserData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateAccount = () => {
    // Basic validation
    if (!formData.name || !formData.email) return;
    onSignUp(formData);
  };

  return (
    <div className="min-h-screen bg-white p-6 max-w-md mx-auto">
      <header className="mb-8">
        <button 
          onClick={() => onNavigate('LOGIN')}
          className="p-2 -ml-2 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold mt-4">Create Account</h1>
        <p className="text-gray-500">Please fill in your details for emergencies.</p>
      </header>

      <div className="space-y-1">
        <Input 
          label="Full Name" 
          placeholder="e.g. Rahul Sharma" 
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
        <Input 
          label="Email Address" 
          placeholder="rahul@example.com" 
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        <Input 
          label="Phone Number" 
          placeholder="+91 9876543210" 
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
        <Input 
          label="Blood Group" 
          placeholder="e.g. O+ Positive" 
          value={formData.bloodGroup}
          onChange={(e) => handleChange('bloodGroup', e.target.value)}
        />
        <Input 
          label="Emergency Contact Number" 
          placeholder="+91 0000000000" 
          type="tel"
          value={formData.emergencyContact}
          onChange={(e) => handleChange('emergencyContact', e.target.value)}
        />
      </div>

      <div className="mt-8">
        <Button onClick={handleCreateAccount}>Create Account</Button>
      </div>
    </div>
  );
};

export default SignUpScreen;
