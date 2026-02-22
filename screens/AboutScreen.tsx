
import React from 'react';
import { Screen } from '../types';

interface AboutScreenProps {
  onNavigate: (screen: Screen) => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ onNavigate }) => {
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
        <h1 className="text-xl font-bold">How SAFE Works</h1>
      </header>

      <main className="p-8 space-y-8 flex-1 overflow-y-auto pb-24">
        <section className="space-y-3">
          <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">SOS Emergency Response</h3>
          <p className="text-gray-600 leading-relaxed">
            The SOS button is designed to instantly alert ambulance services and nearest hospitals. 
            It sends your live location and medical details directly to verified responders.
          </p>
        </section>

        <section className="space-y-3">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">Instant Notifications</h3>
          <p className="text-gray-600 leading-relaxed">
            In the event of an SOS trigger, your pre-configured emergency contacts receive an instant notification 
            containing a link to your current real-time coordinates.
          </p>
        </section>

        <section className="space-y-3">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">Road Hazard Reporting</h3>
          <p className="text-gray-600 leading-relaxed">
            Road hazard reports help authorities fix dangerous roads faster. Community reports are aggregated to prioritize 
            infrastructure repairs for potholes, leakages, and weather-related dangers.
          </p>
        </section>

        <div className="p-6 bg-red-50 rounded-3xl border border-red-100">
          <h4 className="font-bold text-red-900 mb-2">Mission Statement</h4>
          <p className="text-sm text-red-700 leading-relaxed">
            The goal is to reduce accidents and improve emergency response in India through technology-driven transparency 
            and immediate medical communication.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AboutScreen;
