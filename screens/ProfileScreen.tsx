
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Screen, UserData } from '../types';

interface ProfileScreenProps {
  userData: UserData | null;
  onNavigate: (screen: Screen) => void;
  onUpdateProfile: (data: UserData) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userData, onNavigate, onUpdateProfile }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    emergencyContact: '',
    profilePicture: ''
  });
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (userData) {
      setFormData(userData);
    }
  }, [userData]);

  const handleChange = (field: keyof UserData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onUpdateProfile(formData);
    setSaveStatus("Profile Updated!");
    setTimeout(() => {
      setSaveStatus(null);
      onNavigate('HOME');
    }, 1500);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePicture: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto flex flex-col">
      <header className="p-6 flex items-center gap-4 border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <button 
          onClick={() => onNavigate('HOME')}
          className="p-1 -ml-2 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">Your Profile</h1>
      </header>

      <main className="p-6 flex-1 overflow-y-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center text-red-600 mb-4 border-4 border-white shadow-xl ring-1 ring-red-100 overflow-hidden">
              {formData.profilePicture ? (
                <img src={formData.profilePicture} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-bold uppercase">{formData.name?.charAt(0) || 'U'}</span>
              )}
            </div>
            <button 
              onClick={triggerFileUpload}
              className="absolute bottom-4 right-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center border-2 border-white shadow-lg active:scale-90 transition-transform"
              title="Change Photo"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handlePhotoUpload} 
            accept="image/*" 
            className="hidden" 
          />
          
          <button 
            onClick={triggerFileUpload}
            className="text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
          >
            {formData.profilePicture ? 'Change Photo' : 'Upload Photo'}
          </button>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-bold">Use camera or gallery</p>
        </div>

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

        <div className="mt-8 mb-12">
          {saveStatus ? (
            <div className="p-4 bg-green-50 text-green-700 rounded-2xl text-center font-bold animate-in zoom-in">
              {saveStatus}
            </div>
          ) : (
            <Button onClick={handleSave}>Save Changes</Button>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfileScreen;
