
export type Screen = 'LOGIN' | 'SIGNUP' | 'HOME' | 'ABOUT' | 'PROFILE';

export interface UserData {
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  emergencyContact: string;
  profilePicture?: string;
}

export type HazardType = 'Water Leakage' | 'Pothole' | 'Fog' | 'Heavy Rain' | 'Accident' | 'Custom Hazard';
