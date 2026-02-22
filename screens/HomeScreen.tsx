
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Screen, UserData, HazardType } from '../types';

interface HomeScreenProps {
  userData: UserData | null;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

const getHazardTheme = (type: HazardType) => {
  switch (type) {
    case 'Water Leakage':
      return { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', iconBg: 'bg-blue-100' };
    case 'Pothole':
      return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', iconBg: 'bg-amber-100' };
    case 'Fog':
      return { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200', iconBg: 'bg-white' };
    case 'Heavy Rain':
      return { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100', iconBg: 'bg-indigo-100' };
    case 'Accident':
      return { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100', iconBg: 'bg-rose-100' };
    default:
      return { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100', iconBg: 'bg-teal-100' };
  }
};

const HazardIcon = ({ type }: { type: HazardType }) => {
  const size = "w-8 h-8";
  switch (type) {
    case 'Water Leakage':
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case 'Pothole':
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      );
    case 'Fog':
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      );
    case 'Heavy Rain':
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 17l-4 4m0 0l-4-4m4 4V3" />
        </svg>
      );
    case 'Accident':
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    default:
      return (
        <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      );
  }
};

const HomeScreen: React.FC<HomeScreenProps> = ({ userData, onNavigate, onLogout }) => {
  const [activeView, setActiveView] = useState<'HOME' | 'CONTACTS' | 'HAZARDS'>('HOME');
  const [reportStatus, setReportStatus] = useState<string | null>(null);
  const [customHazard, setCustomHazard] = useState('');

  const hazards: HazardType[] = [
    'Water Leakage',
    'Pothole',
    'Fog',
    'Heavy Rain',
    'Accident',
    'Custom Hazard'
  ];

  const handleReportHazard = (hazard: HazardType) => {
    setReportStatus("Hazard Reported Successfully");
    setTimeout(() => {
      setReportStatus(null);
      setActiveView('HOME');
      setCustomHazard('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <div className="flex flex-col">
           <span className="text-red-600 font-bold text-lg tracking-tight">SAFE</span>
           <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('PROFILE')} 
            className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all border border-gray-100 overflow-hidden"
          >
            {userData?.profilePicture ? (
              <img src={userData.profilePicture} alt="P" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </button>
          <button onClick={onLogout} className="text-gray-400 hover:text-red-600 transition-colors p-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col items-center">
        {activeView === 'HOME' && (
          <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* SOS Section */}
            <div className="my-12 flex flex-col items-center">
              <button 
                className="w-56 h-56 rounded-full bg-red-600 flex items-center justify-center active:scale-95 transition-all relative group animate-sos"
                onClick={() => {}} // Does nothing as per requirement
              >
                <div className="absolute inset-0 rounded-full border-4 border-white/20 scale-105"></div>
                <span className="text-white text-5xl font-black tracking-tighter">SOS</span>
              </button>
              <p className="mt-12 text-gray-400 font-medium text-sm animate-pulse tracking-wide">Emergency Trigger</p>
            </div>

            {/* Welcome msg */}
            <div className="w-full mb-8 text-center">
              <h2 className="text-xl font-bold text-gray-800">Hello, {userData?.name?.split(' ')[0] || 'User'}</h2>
              <p className="text-sm text-gray-400">Everything seems normal around you.</p>
            </div>

            {/* Actions */}
            <div className="w-full space-y-4">
              <Button variant="outline" onClick={() => setActiveView('CONTACTS')}>
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Emergency Contacts
              </Button>
              <Button variant="outline" onClick={() => setActiveView('HAZARDS')}>
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Report Road Hazards
              </Button>
              <Button variant="secondary" onClick={() => onNavigate('ABOUT')}>
                How Does Our App Work?
              </Button>
            </div>
          </div>
        )}

        {activeView === 'CONTACTS' && (
          <div className="w-full animate-in fade-in slide-in-from-right-4 duration-300">
            <header className="flex items-center gap-4 mb-8">
               <button onClick={() => setActiveView('HOME')} className="text-gray-400 p-1">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                 </svg>
               </button>
               <h2 className="text-xl font-bold">Emergency Contacts</h2>
            </header>
            
            <div className="bg-gray-50 rounded-3xl p-6 space-y-6">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Your Number</span>
                <span className="text-lg font-semibold text-gray-800">{userData?.phone || "Not Set"}</span>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Emergency Contact</span>
                <span className="text-lg font-semibold text-gray-800">{userData?.emergencyContact || "Not Set"}</span>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Blood Group</span>
                <div className="mt-1">
                  <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-full font-bold text-sm border border-red-100 uppercase">
                    {userData?.bloodGroup || "O+"}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <Button variant="secondary" onClick={() => onNavigate('PROFILE')}>Edit Information</Button>
            </div>
          </div>
        )}

        {activeView === 'HAZARDS' && (
          <div className="w-full animate-in fade-in slide-in-from-right-4 duration-300">
            <header className="flex items-center gap-4 mb-8">
               <button onClick={() => setActiveView('HOME')} className="text-gray-400 p-1">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                 </svg>
               </button>
               <div>
                <h2 className="text-xl font-bold">Report Hazard</h2>
                <p className="text-xs text-gray-400">Select a category to alert nearby users</p>
               </div>
            </header>

            {reportStatus ? (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">{reportStatus}</h3>
              </div>
            ) : (
              <div className="space-y-6 pb-12">
                <div className="grid grid-cols-2 gap-4">
                  {hazards.filter(h => h !== 'Custom Hazard').map((hazard) => {
                    const theme = getHazardTheme(hazard);
                    return (
                      <button
                        key={hazard}
                        onClick={() => handleReportHazard(hazard)}
                        className={`aspect-square p-5 ${theme.bg} border-2 ${theme.border} rounded-[2rem] hover:scale-[1.03] active:scale-95 transition-all flex flex-col items-center justify-center gap-4 group text-center shadow-sm hover:shadow-md`}
                      >
                        <div className={`w-16 h-16 ${theme.iconBg} rounded-2xl flex items-center justify-center ${theme.text} shadow-inner group-hover:scale-110 transition-transform`}>
                          <HazardIcon type={hazard} />
                        </div>
                        <span className={`font-black tracking-tight ${theme.text} text-sm`}>{hazard}</span>
                      </button>
                    );
                  })}
                </div>
                
                <div className="pt-6 border-t-2 border-dashed border-gray-100">
                   <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                     </svg>
                     Custom Hazard Report
                   </h3>
                   <div className="relative group">
                    <textarea
                      placeholder="Describe the danger (e.g., fallen tree, oil spill)..."
                      className="w-full p-5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] text-sm focus:bg-white focus:border-teal-400 focus:ring-4 focus:ring-teal-50 outline-none transition-all placeholder:text-gray-300 min-h-[120px]"
                      value={customHazard}
                      onChange={(e) => setCustomHazard(e.target.value)}
                    ></textarea>
                   </div>
                   <Button 
                    className="mt-4 bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-100" 
                    disabled={!customHazard.trim()} 
                    onClick={() => handleReportHazard('Custom Hazard')}
                  >
                    Submit Report
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomeScreen;
